![Anonymous emblem](/images/Rooms/THM/Anonymous/Anonymous_emblem.svg.png)

> Try to get the two flags! Root the machine and prove your understanding of the fundamentals! This is a virtual machine meant for beginners. Acquiring both flags will require some basic knowledge of Linux and privilege escalation methods.

---

First we run a full port scan with service detection:

```bash
sudo nmap -p- --open -sS -sV -sC -n -Pn -vvv --min-rate 5000 <target_IP> -oN scan
```

![Nmap full port scan results](/images/Rooms/THM/Anonymous/1.png)

![Service and version detection](/images/Rooms/THM/Anonymous/Untitled.png)

We find ports **21** (FTP), **22** (SSH), **139** and **445** (SMB).

First we check what SMB shares, using `smbclient`:

![Listing SMB shares with smbclient](/images/Rooms/THM/Anonymous/Untitled%201.png)

We also add the IP to `/etc/hosts`:

```bash
sudo echo '<target_IP> anonymous.thm' >> /etc/hosts
```

Then we query the shares again. We can connect to the directories we found, but nothing useful is there.

![SMB share contents](/images/Rooms/THM/Anonymous/Untitled%202.png)

Next we enumerate FTP with an anonymous connection:

![Anonymous FTP login](/images/Rooms/THM/Anonymous/2.png)

There is a `/scripts` directory containing a binary called `clean.sh`.

We download the files and modify `clean.sh`, since FTP lets us both download and upload files:

![Modifying clean.sh with a reverse shell](/images/Rooms/THM/Anonymous/3.png)

We use `echo` to inject a reverse shell into `clean.sh`, then start a listener with netcat:

![Netcat listener waiting for the reverse shell](/images/Rooms/THM/Anonymous/4.1.png)

We upload the modified file with the `put` command:

![Uploading the modified script over FTP](/images/Rooms/THM/Anonymous/Untitled%203.png)

After a moment the reverse shell connects and we can read the _**user flag**_:

![User flag](/images/Rooms/THM/Anonymous/4.2.png)

Now we need the second flag, so we look for a privilege escalation path.

First we check whether the user can run anything as root with `sudo -l`, but there is no luck. Then we look for binaries with the SUID bit set:

```bash
find / -perm -4000 -type f -ls 2>/dev/null
```

The list is long, but one binary stands out:

![SUID binary list showing /usr/bin/env](/images/Rooms/THM/Anonymous/5.png)

`/usr/bin/env` has the SUID bit enabled, so we check GTFOBins for the exploit:

![GTFOBins entry for env](/images/Rooms/THM/Anonymous/6.png)

We run it and get root, then read the _**root flag**_.

---
