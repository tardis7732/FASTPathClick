using System;
using System.IO;
using System.Diagnostics;
using System.Text;
using System.Text.RegularExpressions;
using System.Web.Script.Serialization;
[assembly: System.Runtime.Versioning.TargetFramework(".NETFramework,Version=v4.6.2")]
[assembly: System.Reflection.AssemblyVersion("1.0.0.0")]
[assembly: System.Reflection.AssemblyFileVersion("1.0.0.0")]
[assembly: System.Reflection.AssemblyInformationalVersion("1.0.0")]
class Host {
 const string TooLong="Windows 또는 연결 앱에서 이 길이의 경로를 열 수 없습니다.";
 public class Request { public string path {get;set;} public bool openFile {get;set;} }
 public static bool Valid(string p){
  if(String.IsNullOrEmpty(p))return false;
  bool unc=p.StartsWith(@"\\");
  if(unc?!Regex.IsMatch(p,@"^\\\\[\w가-힣][\w가-힣.-]*\\[^\\]+"):!Regex.IsMatch(p,@"^[a-zA-Z]:\\"))return false;
  string tail=p.Substring(unc?2:3).TrimEnd('\\');
  if(Regex.IsMatch(tail,@"[/:*?""<>|\p{Cc}\p{Cf}]"))return false;
  if(tail.Length>0)foreach(string part in tail.Split('\\')){
   if(part.Length==0||part.EndsWith(".")||part.EndsWith(" ")||Regex.IsMatch(part,@"^(CON|PRN|AUX|NUL|COM\d|LPT\d)(\.|$)",RegexOptions.IgnoreCase))return false;
  }
  return String.Equals(Path.GetFullPath(p),p,StringComparison.OrdinalIgnoreCase);
 }
 public static ProcessStartInfo Target(string p,bool openFile){
  if(!Valid(p))throw new ArgumentException();
  if(p.Length>3)p=p.TrimEnd('\\');
  if(!Directory.Exists(p)&&!File.Exists(p)){
   var matches=Regex.Matches(p,@"\.[A-Za-z0-9]{1,12}(?=[,;]?\s)");
   for(int i=matches.Count-1;i>=0&&i>=matches.Count-5;i--){
    string candidate=p.Substring(0,matches[i].Index+matches[i].Length);
    if(Valid(candidate)&&File.Exists(candidate)){p=candidate;break;}
   }
  }
  var attr=File.GetAttributes(p);
  bool dir=(attr&FileAttributes.Directory)!=0;
  if(!dir && openFile)
   return new ProcessStartInfo(p){UseShellExecute=true,Verb="open"};
  if(!dir)p=Path.GetDirectoryName(p);
  if(p==null)throw new IOException();
  return new ProcessStartInfo(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Windows),"explorer.exe"),"\""+(p.EndsWith("\\")?p+".":p)+"\""){UseShellExecute=false};
 }
 static void Main(){
  var json=new JavaScriptSerializer();
  string err=null;
  try{
   var reader=new BinaryReader(Console.OpenStandardInput());
   int len=reader.ReadInt32();
   if(len<1||len>262144)return;
   var req=json.Deserialize<Request>(Encoding.UTF8.GetString(reader.ReadBytes(len)));
   var target=Target(req.path,req.openFile);
   if(!target.UseShellExecute || !Regex.IsMatch(Path.GetExtension(target.FileName),@"^\.(exe|com|bat|cmd|ps1|psm1|vbs|vbe|js|jse|wsf|wsh|hta|msi|msp|scr|pif|lnk|url|reg|cpl|msc|application|scf|jar|py|sh)$",RegexOptions.IgnoreCase|RegexOptions.CultureInvariant)
      || System.Windows.Forms.MessageBox.Show("이 파일은 프로그램을 실행할 수 있습니다. 열까요?\n\n"+target.FileName,"FASTPathClick",System.Windows.Forms.MessageBoxButtons.YesNo,System.Windows.Forms.MessageBoxIcon.Warning,System.Windows.Forms.MessageBoxDefaultButton.Button2)==System.Windows.Forms.DialogResult.Yes)
    Process.Start(target);
  }catch(PathTooLongException){err=TooLong;}
   catch(System.ComponentModel.Win32Exception ex){err=ex.NativeErrorCode==206?TooLong:"기본 앱을 확인하세요. 파일을 열 수 없습니다.";}catch(ArgumentException){err="지원하지 않는 경로입니다.";}
   catch{err="경로를 찾을 수 없습니다. 연결 상태와 접근 권한을 확인하세요.";}
  var bytes=Encoding.UTF8.GetBytes(json.Serialize(new {ok=err==null,error=err}));
  using(var writer=new BinaryWriter(Console.OpenStandardOutput())){writer.Write(bytes.Length);writer.Write(bytes);}
 }
}

