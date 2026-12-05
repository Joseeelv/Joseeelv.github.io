> _Pickle Rick is a TryHackMe machine themed around the animated series Rick and Morty. In this machine we must obtain the three ingredients so Rick can brew his potion.
> We use a Linux machine, knowledge of Linux commands, and tools and knowledge about web pages._

# Task 1: Ingredient 1

As explained in the introduction, the goal is to obtain the three ingredients of Rick's potion.

First we start the machine and get its IP address.

To begin the lab we use _**Nmap**_ to find the open ports and see how we can take advantage of them.

With `nmap -p- -v <target_IP>` we get:

![Ports 22 and 80 are open](/images/Rooms/THM/PickleRick/a.png)

Then we run:

```bash
nmap -sC -sV -p22,80 --min-rate 3000 <target_IP>
```

to get more detailed information:

![Port 80 is HTTP and port 22 is SSH](/images/Rooms/THM/PickleRick/Untitled%201.png)

Since port 80 serves HTTP, we open the website:

![Pickle Rick website](/images/Rooms/THM/PickleRick/Untitled.png)

At first there is nothing relevant, but we can inspect the source code to find information:

![Username in an HTML comment](/images/Rooms/THM/PickleRick/Untitled%202.png)

Now we can scan the website for directories. With **gobuster** we search for hidden directories that may contain information:

![Gobuster directory scan](/images/Rooms/THM/PickleRick/Untitled%203.png)

We find `/assets` and `/robots.txt`. We visit both:

![Assets directory](/images/Rooms/THM/PickleRick/Untitled%204.png)

![robots.txt content](/images/Rooms/THM/PickleRick/b.png)

In `robots.txt` we find a string; it may be a new username or a password.

With a username and a candidate password we open `http://<target_IP>/login.php` and try the credentials:

![Successful login](/images/Rooms/THM/PickleRick/Untitled%205.png)

We get a console where we can enter commands. If we list the directory we find the first ingredient:

![First ingredient](/images/Rooms/THM/PickleRick/Untitled%206.png)

![First flag](/images/Rooms/THM/PickleRick/c.png)

Opening `clue.txt` tells us to keep looking around the system, browsing other directories.

# Task 2: Ingredient 2

The second ingredient is not in this directory, so we move through the others:

![Finding /home and /root](/images/Rooms/THM/PickleRick/Untitled%207.png)

We start with `/home` looking for the next ingredient:

![/home contains rick and ubuntu](/images/Rooms/THM/PickleRick/Untitled%208.png)

In the `rick` directory there is a file called _second ingredients_:

![Second ingredient](/images/Rooms/THM/PickleRick/Untitled%209.png)

# Task 3: Ingredient 3

For the third ingredient we must look in the `root` directory, next to `home`, but only users with root permissions can access it.

Running `sudo -l` shows what we can do as root:

![sudo -l output](/images/Rooms/THM/PickleRick/Untitled%2010.png)

All commands are allowed, but `sudo su` does not work. Instead we read the file with root privileges:

```bash
sudo less /root/"3rd.txt"
```

![Third ingredient](/images/Rooms/THM/PickleRick/Untitled%2011.png)

---
