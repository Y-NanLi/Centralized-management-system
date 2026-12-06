using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Threading.Tasks;
using System.Windows.Forms;

/* CRM系统 Windows 安装程序
   双击运行：选解压位置 + 是否建桌面快捷方式，然后把内嵌的 payload.zip 解压过去。
   命令行（给批量部署用）：
     CRM系统-安装程序.exe --dir "D:\CRM系统" [--shortcut] [--run]
   数据不覆盖：目标目录里已有的 data\ 原样保留，所以同一个包也能当升级包用。 */

static class Installer
{
    public const string AppName = "CRM系统";

    public static string DefaultDir()
    {
        if (Directory.Exists(@"D:\")) return @"D:\CRM系统";
        return Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), @"Programs\CRM系统");
    }

    public static void Extract(string dir, Action<int> progress)
    {
        var asm = Assembly.GetExecutingAssembly();
        using (var stream = asm.GetManifestResourceStream("payload.zip"))
        {
            if (stream == null) throw new Exception("安装包内缺少 payload.zip，文件可能已损坏。");
            using (var zip = new ZipArchive(stream, ZipArchiveMode.Read))
            {
                int total = zip.Entries.Count;
                int done = 0;
                foreach (var e in zip.Entries)
                {
                    done++;
                    if (progress != null && (done % 15 == 0 || done == total)) progress(done * 100 / total);
                    string name = e.FullName.Replace('/', Path.DirectorySeparatorChar);
                    /* 安装包不打包数据目录；万一有，也不碰用户已有的 data */
                    if (name.StartsWith("data" + Path.DirectorySeparatorChar, StringComparison.OrdinalIgnoreCase)) continue;
                    string full = Path.GetFullPath(Path.Combine(dir, name));
                    if (!full.StartsWith(Path.GetFullPath(dir), StringComparison.OrdinalIgnoreCase))
                        throw new Exception("安装包里的路径不合法：" + e.FullName);
                    if (name.EndsWith(Path.DirectorySeparatorChar.ToString())) { Directory.CreateDirectory(full); continue; }
                    Directory.CreateDirectory(Path.GetDirectoryName(full));
                    e.ExtractToFile(full, true);
                }
            }
        }
        if (progress != null) progress(100);
    }

    public static string CreateShortcut(string dir)
    {
        string desktop = Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory);
        string lnk = Path.Combine(desktop, AppName + ".lnk");
        object shell = Activator.CreateInstance(Type.GetTypeFromProgID("WScript.Shell"));
        object sc = shell.GetType().InvokeMember("CreateShortcut", BindingFlags.InvokeMethod, null, shell, new object[] { lnk });
        Type t = sc.GetType();
        t.InvokeMember("TargetPath", BindingFlags.SetProperty, null, sc, new object[] { Path.Combine(dir, "启动.bat") });
        t.InvokeMember("WorkingDirectory", BindingFlags.SetProperty, null, sc, new object[] { dir });
        string ico = Path.Combine(dir, "crm.ico");
        if (File.Exists(ico)) t.InvokeMember("IconLocation", BindingFlags.SetProperty, null, sc, new object[] { ico + ",0" });
        t.InvokeMember("Description", BindingFlags.SetProperty, null, sc, new object[] { "CRM系统（报价 / 合同 / 送货单）" });
        t.InvokeMember("Save", BindingFlags.InvokeMethod, null, sc, null);
        return lnk;
    }

    public static void Launch(string dir)
    {
        Process.Start(new ProcessStartInfo
        {
            FileName = Path.Combine(dir, "启动.bat"),
            WorkingDirectory = dir,
            UseShellExecute = true,
        });
    }

    [STAThread]
    static void Main(string[] args)
    {
        string dir = null;
        bool shortcut = false, run = false;
        for (int i = 0; i < args.Length; i++)
        {
            string a = args[i].ToLowerInvariant();
            if (a == "--dir" && i + 1 < args.Length) dir = args[++i];
            else if (a == "--shortcut") shortcut = true;
            else if (a == "--run") run = true;
        }
        if (dir != null)
        {
            try
            {
                Directory.CreateDirectory(dir);
                Extract(dir, null);
                if (shortcut) CreateShortcut(dir);
                if (run) Launch(dir);
                Environment.Exit(0);
            }
            catch (Exception ex)
            {
                try { File.WriteAllText(Path.Combine(Path.GetTempPath(), "crm-install-error.txt"), ex.ToString()); } catch { }
                Environment.Exit(1);
            }
            return;
        }
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        Application.Run(new SetupForm());
    }
}

class SetupForm : Form
{
    readonly TextBox dirBox = new TextBox();
    readonly CheckBox desktop = new CheckBox();
    readonly ProgressBar bar = new ProgressBar();
    readonly Label status = new Label();
    readonly Button installBtn = new Button();
    readonly Button browseBtn = new Button();

    public SetupForm()
    {
        Text = "CRM系统 安装程序";
        ClientSize = new Size(560, 380);
        StartPosition = FormStartPosition.CenterScreen;
        FormBorderStyle = FormBorderStyle.FixedDialog;
        MaximizeBox = false; MinimizeBox = false;
        Font = new Font("Microsoft YaHei UI", 9F, FontStyle.Regular, GraphicsUnit.Point);
        BackColor = Color.White;

        var head = new Panel { Bounds = new Rectangle(0, 0, 560, 92), BackColor = Color.FromArgb(176, 54, 43) };
        var icon = new PictureBox { Bounds = new Rectangle(24, 20, 52, 52), SizeMode = PictureBoxSizeMode.Zoom };
        try { icon.Image = Icon.ExtractAssociatedIcon(Application.ExecutablePath).ToBitmap(); } catch { }
        var title = new Label { Text = Installer.AppName + " 安装程序", ForeColor = Color.White, Font = new Font("Microsoft YaHei UI", 15F, FontStyle.Bold), Bounds = new Rectangle(90, 20, 380, 34), AutoSize = false };
        var sub = new Label { Text = "报价 · 合同 · 送货单  ·  Windows 本地版", ForeColor = Color.FromArgb(255, 226, 221), Font = new Font("Microsoft YaHei UI", 9F), Bounds = new Rectangle(92, 56, 400, 22), AutoSize = false };
        head.Controls.AddRange(new Control[] { icon, title, sub });

        var lbl = new Label { Text = "解压位置（安装目录）", Bounds = new Rectangle(28, 112, 300, 20) };
        dirBox.Text = Installer.DefaultDir();
        dirBox.Bounds = new Rectangle(28, 136, 424, 26);
        browseBtn.Text = "浏览…";
        browseBtn.Bounds = new Rectangle(462, 134, 70, 30);
        browseBtn.Click += (s, e) =>
        {
            using (var d = new FolderBrowserDialog())
            {
                d.Description = "选择安装到哪个文件夹（目录不存在会自动创建）";
                d.SelectedPath = Directory.Exists(dirBox.Text) ? dirBox.Text : Path.GetPathRoot(dirBox.Text);
                if (d.ShowDialog(this) == DialogResult.OK) dirBox.Text = d.SelectedPath;
            }
        };

        desktop.Text = "在桌面创建快捷方式";
        desktop.Checked = true;
        desktop.Bounds = new Rectangle(28, 178, 300, 24);

        var hint = new Label
        {
            Text = "同一个包也能当升级包用：目标目录里已有的 data\\ 会原样保留。\nWindows 7 装不了（需要 Node.js 22 的运行环境，Win10 / 11 即可）。",
            ForeColor = Color.FromArgb(120, 128, 140),
            Bounds = new Rectangle(28, 208, 504, 40),
        };

        bar.Bounds = new Rectangle(28, 254, 504, 10);
        bar.Visible = false;
        status.ForeColor = Color.FromArgb(90, 98, 110);
        status.Bounds = new Rectangle(28, 270, 504, 22);

        installBtn.Text = "开始安装";
        installBtn.Bounds = new Rectangle(348, 320, 100, 34);
        installBtn.BackColor = Color.FromArgb(47, 111, 208);
        installBtn.ForeColor = Color.White;
        installBtn.FlatStyle = FlatStyle.Flat;
        installBtn.FlatAppearance.BorderSize = 0;
        installBtn.Click += async (s, e) => await DoInstall();

        var closeBtn = new Button { Text = "关闭", Bounds = new Rectangle(456, 320, 76, 34), FlatStyle = FlatStyle.Flat };
        closeBtn.FlatAppearance.BorderColor = Color.FromArgb(210, 216, 226);
        closeBtn.Click += (s, e) => Close();

        Controls.AddRange(new Control[] { head, lbl, dirBox, browseBtn, desktop, hint, bar, status, installBtn, closeBtn });
        AcceptButton = installBtn;
    }

    async Task DoInstall()
    {
        string dir = dirBox.Text.Trim().Trim('"');
        if (dir.Length == 0) { MessageBox.Show(this, "请先选一个安装位置。", "提示", MessageBoxButtons.OK, MessageBoxIcon.Information); return; }
        try
        {
            dir = Path.GetFullPath(dir);
            if (dir.Length < 4) throw new Exception("路径太短，选个子目录吧。");
        }
        catch (Exception ex) { MessageBox.Show(this, ex.Message, "路径不对", MessageBoxButtons.OK, MessageBoxIcon.Warning); return; }

        try { Directory.CreateDirectory(dir); File.WriteAllText(Path.Combine(dir, ".write-test"), "ok"); File.Delete(Path.Combine(dir, ".write-test")); }
        catch (Exception ex) { MessageBox.Show(this, "这个目录写不进去：" + ex.Message + "\n换个位置试试（比如 D:\\CRM系统）。", "没有写入权限", MessageBoxButtons.OK, MessageBoxIcon.Warning); return; }

        installBtn.Enabled = false; browseBtn.Enabled = false; dirBox.Enabled = false; desktop.Enabled = false;
        bar.Visible = true; bar.Value = 0;
        status.Text = "正在解压，大概需要十几秒…";
        try
        {
            await Task.Run(() => Installer.Extract(dir, (p) => BeginInvoke((Action)(() => { bar.Value = Math.Min(100, p); status.Text = "正在解压… " + p + "%"; }))));
            string lnk = null;
            if (desktop.Checked)
            {
                try { lnk = Installer.CreateShortcut(dir); } catch (Exception ex) { status.Text = "程序装好了，但桌面快捷方式没建成：" + ex.Message; }
            }
            bar.Value = 100;
            status.Text = "已安装到 " + dir + (lnk != null ? "，桌面快捷方式已创建" : "");
            var r = MessageBox.Show(this, "装好了：" + dir + "\n\n现在启动吗？", "安装完成", MessageBoxButtons.YesNo, MessageBoxIcon.Information);
            if (r == DialogResult.Yes) Installer.Launch(dir);
            Close();
        }
        catch (Exception ex)
        {
            bar.Visible = false;
            status.Text = "";
            MessageBox.Show(this, "安装失败：" + ex.Message, "出错了", MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
        finally
        {
            installBtn.Enabled = true; browseBtn.Enabled = true; dirBox.Enabled = true; desktop.Enabled = true;
        }
    }
}
