# AWS in plain English: what EC2, IAM, S3 and other services do

Published: 2026-08-21
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/aws-in-plain-english-what-ec2-iam-s3-and-other-services-do/
Language: en
Portuguese original: https://www.gpupo.com/posts/amazon-web-services-in-plain-english/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: AWS, Cloud, Infrastructure, Software architecture, Cloud Computing

---

It's been a while since I laughed at a type of content that is repeated across the web.

<figure class="editorial-photo">
  <img src="/assets/images/amazon-web-services-in-plain-english/cloud-storage.webp" alt="Applications connect to storage services and the underlying infrastructure in a layered diagram." width="472" height="436" loading="lazy" decoding="async">
  <figcaption>An example of cloud storage architecture. Leoinspace / <a href="https://commons.wikimedia.org/wiki/File:Cloud_storage_architecture.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Uncropped WebP copy.</figcaption>
</figure>

AWS advertises a service called something like **ContainerCache**, **ElastiCast** or **QR72** and for a few seconds you wonder:

> Does this really exist or did someone just invent it?

The three names above I invented.

The problem is that they could perfectly exist.

After so many years working with infrastructure, cloud and architecture, I decided to leave an adapted version of that old joke on the blog: **what would AWS services be like if the names explained what they really do?**

It is not official documentation, much less a complete AWS catalog.

He's a translator.

From **AWSês** to Portuguese.

## First, the basic kit

There are a few services that come up in almost any conversation about AWS.

### EC2

**Should be called:** Amazon Virtual Servers

**What it is for:** running virtual machines.

You choose CPU, memory, disk, operating system and upload what, before the cloud, we would simply call a **server**.

**In clear Portuguese:**

> “I need Linux connected somewhere.”

EC2.

### IAM

**Should be called:** Amazon Users, Permissions and Keys

IAM is the place where you answer questions like:

- who can enter;
- who can do what;
- which application can access which service;
- what credentials exist;
- what permissions are being granted.

**In clear Portuguese:**

> “Who can press this button?”

IAM.

And, as is almost always the case with security, it starts simple and can end with a JSON policy that no one wants to edit on Friday at 5:42 pm.

### S3

**Should be called:** Amazon Giant File Bucket

You put files there.

Images. Backups. Logs. Artifacts. Exports. Datasets. Documents. Static files.

And half of AWS seems to, at some point, want to put something on S3 or get something from there.

**In clear Portuguese:**

> “I need to save a file and I don’t want to manage a filesystem.”

S3.

### VPC

**Should be called:** Amazon Private Network

It's your virtual network within AWS.

Subnets, routes, gateways, IP addresses, rules and the other ingredients necessary to transform:

> “I have some machines in the cloud.”

at:

> “I have a network architecture that now needs a diagram.”

For those who know traditional networks, think of switches, segments, routing and firewalls, but defined by software.

### Lambda

**Should be called:** Amazon Run This Function For Me

You deliver a small function. AWS executes when something happens.

A file has arrived. An API was called. A message appeared. An event occurred.

**In clear Portuguese:**

> “When X happens, run this code.”

Lambda.

It's simple until someone builds an entire application with 137 functions, 46 triggers and no one remembers who calls who.

## Building web applications

Now we get to the part that normally appears when someone decides to put an application on AWS.

### API Gateway

**Should be called:** Amazon API Front Door

It's in front of your API.

It can receive requests, define routes, authentication, limits and versions, in addition to forwarding calls to other components.

**In clear Portuguese:**

> “Everything that arrives at my API passes through here first.”

### RDS

**Should be called:** Amazon SQL Database

You want PostgreSQL, MySQL or some other relational database without having to manage every detail of the machine it runs on.

RDS.

**In clear Portuguese:**

> “I want PostgreSQL, but I’d rather not spend my Sunday updating PostgreSQL.”

### Route 53

**Should be called:** Amazon DNS

It's DNS.

Records. Domains. Name resolution. Health checks. Routing.

The name comes from a reference to port 53 used by DNS, because naturally this is the first thing every developer thinks when they need to set up a domain.

**In clear Portuguese:**

> “I want api.example.com to point to something.”

Route 53.

### SES

**Should be called:** Amazon Send Email

Used to send emails via applications.

Registration confirmation. Password recovery. Alerts. Notifications. Campaigns, depending on how you build the solution.

**In clear Portuguese:**

> “My application needs to send an email.”

SES.

### CloudFront

**Should be called:** Amazon CDN

Distributes content across multiple points in the AWS infrastructure to deliver it closer to the user.

**In clear Portuguese:**

> “I want this file to reach someone on the other side of the planet faster.”

CloudFront.

### ElastiCache

**Should be called:** Amazon Managed Cache

Redis, Valkey, Memcached and things in that family.

The idea is to avoid going to the bank every time someone asks the same thing.

**In clear Portuguese:**

> “I already calculated this once. Can I keep the result for a few minutes?”

ElastiCache.

### DynamoDB

**Should be called:** Amazon Very Fast NoSQL Database

Distributed, managed bank designed to work on a large scale without you needing to manage bank servers.

**In clear Portuguese:**

> “I need to store and fetch data very quickly and my problem does not necessarily require SQL.”

DynamoDB.

## Messaging and integration

Distributed applications eventually discover a universal truth:

**sometimes it's better to leave a message than wait for the other system to respond.**

This is where queues, events and messaging begin.

### SQS

**Should be called:** Amazon Queue

It's a queue.

Someone posts a message. Another component picks up later.

**In clear Portuguese:**

> “Do it when you can.”

SQS.

It is one of the simplest and most useful distributed architecture ideas.

And no: “message” here does not mean WhatsApp, SMS or email. It's just a unit of work waiting for someone to process it.

### SNS

**Should be called:** Amazon Publish This Everywhere

You publish a message and several interested parties can receive it.

**In clear Portuguese:**

> “Something happened. Let anyone who is interested know.”

SNS.

### EventBridge

**Should be called:** Amazon Something Happened

An event happened.

Order created. File processed. Deployment completed. Payment confirmed.

Something changes and other systems can react.

**In clear Portuguese:**

> “When X happens, whoever wants can do Y.”

## Containers

Naturally, AWS also needed several different answers for:

> “Where do I run my container?”

### ECS

**Should be called:** Amazon Run My Containers

You have containers. AWS coordinates where and how they will run.

**In clear Portuguese:**

> “I have Docker. I want to run this on AWS without necessarily adopting Kubernetes.”

ECS.

### EKS

**Should be called:** Amazon Kubernetes

It's Kubernetes managed by AWS.

**In clear Portuguese:**

> “I want Kubernetes.”

EKS.

Naturally, this does not mean:

> “I want simplicity.”

They are different phrases.

### Fargate

**Should be called:** Amazon Containers Without Thinking About Servers

You want to run containers, but you don't want to choose and manage the servers behind them.

**In clear Portuguese:**

> “It only runs my container.”

Fargate.

## Deployment and infrastructure

At some point, someone realized that clicking the console fifty times isn't exactly an operational strategy.

### CloudFormation

**Should be called:** Amazon Infrastructure Definition File

You describe your infrastructure. AWS tries to build that for you.

Server. Network. Bank. Load balancer. Permissions. Other services.

**In clear Portuguese:**

> “Instead of clicking everything again, I want to declare what my infrastructure should look like.”

CloudFormation.

Or, for those who have already gone too far:

> “YAML now runs my datacenter.”

### CodePipeline

**Should be called:** Amazon CI/CD Pipeline

Organizes build, test and deploy stages.

**In clear Portuguese:**

> “When someone commits, I want a sequence of things to happen.”

### CodeDeploy

**Should be called:** Amazon Put This Version Into Production

Helps distribute new versions of applications to runtime environments.

**In clear Portuguese:**

> “The new version is ready. Put it on the servers without turning it into a ritual.”

### Elastic Beanstalk

**Should be called:** Amazon Please Deploy My App

You submit your application. The service configures much of the infrastructure necessary to run it.

**In clear Portuguese:**

> "I have an application. I don't want to start designing subnets."

Beanstalk tries to help.

## Data

When you accumulate enough data, AWS naturally offers another entire collection of services.

### Kinesis

**Should be called:** Amazon Firehose of Events

It is used to receive large streams of data continuously.

Telemetry. Events. Logs. Clicks. Sensors. Transactions.

**In clear Portuguese:**

> “There is a huge amount of data coming in non-stop.”

Kinesis.

### Redshift

**Should be called:** Amazon Data Warehouse

It is used to store and query large volumes of analytical data.

**In clear Portuguese:**

> “We have a lot of data and now someone wants a dashboard.”

Redshift.

### Glue

**Should be called:** Amazon Data Plumbing

Helps discover, prepare, catalog, and transform data.

**In clear Portuguese:**

> “Data is scattered all over the place and we need to turn it into something usable.”

Glue.

The name, interestingly, is one of the few that even makes sense.

It's glue.

### Athena

**Should be called:** Amazon SQL Over Files

You have files on S3 and want to run SQL on them.

Athena.

**In clear Portuguese:**

> “Can I consult this pile of CSV and Parquet without climbing a bank?”

Yes.

## Backup and files you may never want to see again

### Glacier

**Should be called:** Amazon Put This Somewhere Cheap

Suitable for long-term archiving.

**In clear Portuguese:**

> “I need to store this for years, but probably no one will open it tomorrow.”

Perfect for the archive:

`backup_final_final_agora-vai_2019.zip`

## Corporate networks

For companies that still have data centers, that is, practically any company large enough, there are specific services.

### Direct Connect

**Should be called:** Amazon Private Cable To AWS

Creates dedicated connectivity between your infrastructure and AWS.

**In clear Portuguese:**

> “I don’t want to rely solely on the public internet to connect my datacenter to AWS.”

### Storage Gateway

**Should be called:** Amazon Cloud Storage Intending To Be Local Storage

Bridges the gap between on-premises environments and AWS storage.

**In clear Portuguese:**

> “I have old systems hoping to find storage here, but I want to get the data there.”

### WorkSpaces

**Should be called:** Amazon Remote Desktop

Virtual desktop hosted on AWS.

**In clear Portuguese:**

> “I need to hand over a corporate computer to someone without physically handing over a computer.”

## Security

Naturally, after you've built all of this, another little question arises:

> Are you safe?

AWS also sells some answers.

### WAF

**Should be called:** Amazon Web Request Bouncer

Analyzes HTTP requests and can block unwanted patterns.

Bots. Attacks. Repeated attempts. Suspicious requests.

**In clear Portuguese:**

> “Before this request arrives in my application, see if it seems like a bad idea.”

WAF.

### Inspector

**Should be called:** Amazon Security Inspector

Here those responsible for the names almost got it right.

Scans for vulnerabilities and security issues in workloads.

**In clear Portuguese:**

> “Take a look at this and tell me where I’m potentially in trouble.”

### Secrets Manager

**Should be called:** Amazon Please Don't Put Passwords In Git

Store passwords, tokens and other credentials.

**In clear Portuguese:**

> “Where do we put that password that definitely shouldn’t be in the `.env.production` sent via Slack?”

Here.

## And finally: the services needed to administer the services

This might be my favorite category.

AWS has become powerful enough to be complex.

Then it created services to help you manage the complexity of the services it created itself.

It's almost a philosophical category.

### CloudWatch

**Should be called:** Amazon Metrics, Logs and Alarms

You look at applications and infrastructure.

Metrics. Logs. Alarms. Dashboards.

**In clear Portuguese:**

> “I want to find out that something broke before the customer calls me.”

CloudWatch.

### CloudTrail

**Should be called:** Amazon Who Did That?

Records activities carried out in your AWS account.

Who called a certain API? Who changed a setting? When?

**In clear Portuguese:**

> “Who moved this?”

CloudTrail.

Perhaps one of the most useful services after someone said:

> “I didn’t change anything.”

### AWS Config

**Should be called:** Amazon What Changed?

Maintains history and evaluates configurations of your resources.

**In clear Portuguese:**

> “Yesterday it worked. What changed?”

### Trusted Advisor

**Should be called:** Amazon You Are Wasting Money Here

Analyzes your environment and offers recommendations related to cost, performance, security and other aspects.

**In clear Portuguese:**

> “Is there anything plugged in that no one uses?”

Often, yes.

## The real problem is not the names

The joke works because AWS's names are quirky.

EC2. S3. SQS. SNS. ECS. EKS. SES. RDS. IAM. VPC.

You can participate in a perfectly serious meeting by saying:

> “Place the ALB in front of the ECS within the VPC, use IAM to access S3, send events via SNS to SQS and observe everything in CloudWatch.”

And no one calls the police.

After a few years, this seems completely normal.

But there is a more interesting problem behind the joke.

**Cloud computing has created an abstraction for virtually every operational problem we encounter.**

Server became service.

Disco became a service.

Queue became service.

DNS became a service.

Banking became a service.

Cache became a service.

Load balancer became a service.

Logs became a service.

Secrets became a service.

Events became services.

Permissions became a service.

Even managing services became a service.

This is extraordinarily powerful.

And it also explains why cloud architectures can get extraordinarily complicated.

## My rule remains the same

When I'm evaluating an AWS architecture, I try to ignore the product names for a few minutes.

Instead of asking:

> “Are we going to use EventBridge, SNS or SQS?”

First I ask:

> “What problem are we trying to solve?”

Do we need a queue?

Do we need to publish an event?

Do we need multiple consumers to be notified?

Do we need to decouple two systems?

Do we need to execute anything afterwards?

Only then do I return to the names of the services.

Because architecture should start with the problem.

Not through the supplier's catalogue.

Perhaps this is the most useful version of **Amazon Web Services in Plain English**:

**EC2 is a server.**

**S3 stores files.**

**RDS is a database.**

**SQS is a queue.**

**SNS distributes messages.**

**Lambda performs functions.**

**CloudFront is CDN.**

**Route 53 is DNS.**

**IAM controls who can do what.**

**CloudWatch helps you find out what's going on.**

And AWS?

Well.

AWS should perhaps have simply been called:

**Amazon Datacenter as an API.**

But someone in marketing would probably have found it too simple.
