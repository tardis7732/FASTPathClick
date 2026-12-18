using System;
using System.IO;
class CheckPaths {
 static void Main(string[] args){
  string root=Path.GetFullPath(args[0]);
  foreach(int size in new int[]{259,260,261,512,1024}){
   string folder=root;
   while(size-folder.Length>100)folder+=@"\project_ABCDEFGHIJKLMNOPQRSTUVWXYZ";
   string path=folder+"\\"+new string('x',size-folder.Length-5)+".txt";
   Directory.CreateDirectory(folder);
   File.WriteAllText(path,"test");
   var file=Host.Target(path,true);
   if(file.FileName!=path||!file.UseShellExecute||Host.Target(path,false).Arguments!="\""+folder+"\""||Host.Target(folder,true).UseShellExecute)throw new Exception(path);
   Console.WriteLine("Passed "+path.Length);
  }
  if(Host.Valid(root+@"\..\oops")||Host.Valid(root+@"\CON.txt"))throw new Exception("Invalid path accepted");
 }
}
