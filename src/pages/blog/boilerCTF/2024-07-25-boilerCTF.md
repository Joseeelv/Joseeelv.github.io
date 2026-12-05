> Intermediate level CTF, just enumerate, you'll get there.

First we scan the network to see which ports are open:

![Nmap port scan](/images/Rooms/THM/BoilerCTF/Untitled.png)

Then we check what the web service is serving:

![Apache default page](/images/Rooms/THM/BoilerCTF/Untitled%201.png)

It is the default Apache page, so we look for hidden directories:

![Gobuster directory scan](/images/Rooms/THM/BoilerCTF/Untitled%202.png)

Nothing useful there, so we try to log into the FTP server as _Anonymous_:

![Anonymous FTP login](/images/Rooms/THM/BoilerCTF/Untitled%203.png)

We download the file and open it:

![Downloaded file content](/images/Rooms/THM/BoilerCTF/Untitled%204.png)

It is unreadable, so we decode it. The result is: _Just wanted to see if you find it. Lol. Remember: Enumeration is the key!_

![Decoded message](/images/Rooms/THM/BoilerCTF/Untitled%205.png)

We also find a `robots.txt` file with a series of ASCII numbers. Converting them to base64 and MD5 gives the string _kidding_, a waste of time.

Let's keep checking:

![robots.txt content](/images/Rooms/THM/BoilerCTF/Untitled%206.png)

There is nothing visible in `/joomla`, so we look for hidden directories inside it:

![Gobuster scan against /joomla](/images/Rooms/THM/BoilerCTF/Untitled%207.png)

We find a large number of hidden directories. One of them is `/_tests`:

![Contents of /_tests](/images/Rooms/THM/BoilerCTF/Untitled%208.png)

Searching for `sar2html` on Google leads to an exploit in exploit-db: <https://www.exploit-db.com/exploits/47204>.

The exploit allows remote command execution through the `plot` parameter in the navigation bar, so we test it:

![Remote command execution through sar2html](/images/Rooms/THM/BoilerCTF/Untitled%209.png)

Running `whoami` returns `www-data`, as expected for a web server. We list the files to see what is there:

![Directory listing through the RCE](/images/Rooms/THM/BoilerCTF/Untitled%2010.png)

The most interesting file is `log.txt`. Using `plot=;cat log.txt` we get the login history:

![Login history from log.txt](/images/Rooms/THM/BoilerCTF/Untitled%2011.png)

The username is _basterd_ and the password is _superduperp@$$_, so we connect over SSH:

![SSH login](/images/Rooms/THM/BoilerCTF/Untitled%2012.png)

Inside we find `backup.sh`, which contains the credentials of another user. We pivot with `su stoner` and the password `superduperp@$$no1knows`, then browse that user's directory.

We have the user flag:

![User flag](/images/Rooms/THM/BoilerCTF/Untitled%2013.png)

The root flag must be in `/root`, so we escalate privileges. First we check whether `stoner` can run any binary with `sudo -l`:

![sudo -l output](/images/Rooms/THM/BoilerCTF/Untitled%2014.png)

No luck again, so we look for binaries with the SUID bit set:

![SUID binary search](/images/Rooms/THM/BoilerCTF/Untitled%2015.png)

The interesting one is `/find`, so we search for the GTFOBins technique and gain access:

![Root shell through find](/images/Rooms/THM/BoilerCTF/Untitled%2016.png)

We read the root flag and the challenge is done.

---
