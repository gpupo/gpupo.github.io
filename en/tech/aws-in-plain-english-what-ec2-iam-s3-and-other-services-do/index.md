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

Every so often I come across a variation on an old joke about AWS. It still makes me laugh.

<figure class="editorial-photo">
  <img src="/assets/images/amazon-web-services-in-plain-english/cloud-storage.webp" alt="Diagram showing how public APIs connect to compute servers, storage pools and physical storage across cloud locations." width="472" height="436" loading="lazy" decoding="async">
  <figcaption>An example of cloud storage architecture. Leoinspace / <a href="https://commons.wikimedia.org/wiki/File:Cloud_storage_architecture.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Uncropped WebP copy.</figcaption>
</figure>

AWS announces a service called **ContainerCache**, **ElastiCast** or **QR72**. For a few seconds you have to ask yourself a question.

> Is that a real service, or did somebody just make it up?

I made up all three. The trouble is, all three sound plausible.

After all these years working on infrastructure, cloud computing and architecture, I figured I’d put my own version of the joke on the blog. **What if AWS named its services after what they actually do?**

Consider this a pocket translator from AWS-speak to plain English. For official documentation or a complete catalog, you’ll have to go to AWS.

## The starter kit

These come up in just about every conversation about AWS.

### EC2

I’d call it **Amazon Virtual Servers**.

Pick a CPU, memory, disk and operating system. Start the virtual machine. Before the cloud, we had a word for this. A **server**.

> I need a Linux box running somewhere.

EC2.

### IAM

I’d call it **Amazon Users, Permissions and Keys**.

Who can sign in? What can they do? Which app can use which service? What credentials exist, and what permissions have we granted?

> Who gets to push this button?

IAM. As with most things in security, it starts out simple and can end with a JSON policy nobody wants to edit at 5:42 p.m. on a Friday.

### S3

I’d call it **Amazon Giant File Bucket**.

Put your files here. Images, backups, logs, build artifacts, exports, datasets, documents, static assets. At some point half of AWS seems to want to put something in S3 or get something out of it.

> I need to store a file, and I’d rather leave the filesystem to someone else.

S3.

### VPC

I’d call it **Amazon Private Network**.

Your virtual network inside AWS. You start out with a simple enough description.

> I’ve got a few machines in the cloud.

Add subnets, routes, gateways, IP addresses and rules, and pretty soon the description changes.

> I’ve got a network architecture that now needs a diagram.

If you know your way around a traditional network, think switches, segments, routing and firewalls, all defined in software.

### Lambda

I’d call it **Amazon Run This Function For Me**.

Give AWS a small function to run when something happens. A file arrives, someone calls an API, a message comes in.

> When X happens, run this code.

Simple enough, until somebody builds an entire app out of 137 functions and 46 triggers and nobody remembers what calls what.

## Putting a web app on AWS

Here’s the next batch of names you’ll probably run into.

### API Gateway

I’d call it **Amazon API Front Door**.

It sits in front of your API. It can take requests, handle routing, authentication, limits and versions, and forward calls to other components.

> Everything headed for my API stops here first.

### RDS

I’d call it **Amazon SQL Database**.

You want PostgreSQL, MySQL or another relational database. You’d be happy to let someone else manage the details of the machine it runs on.

> I’d like PostgreSQL. I’d also like to spend my Sunday doing something other than updating PostgreSQL.

### Route 53

I’d call it **Amazon DNS**.

It’s DNS. Domains, records, name resolution, health checks and routing.

The name refers to port 53, which DNS uses. Naturally, the port number is the first thing every developer thinks of when setting up a domain.

> I need api.exemplo.com to point somewhere.

Route 53.

### SES

I’d call it **Amazon Send Email**.

Your app can send signup confirmations, password resets, alerts and notifications. Depending on what you build, it can send campaigns too.

> My app needs to send email.

### CloudFront

I’d call it **Amazon CDN**.

AWS distributes content across its network so it can deliver it from somewhere closer to the user.

> I’d like this file to reach someone on the other side of the planet a little faster.

### ElastiCache

I’d call it **Amazon Managed Cache**.

Redis, Valkey, Memcached and the like. Saves you a trip to the database every time someone asks the same question.

> I’ve already worked that out once. Can I hang on to the result for a few minutes?

### DynamoDB

I’d call it **Amazon Very Fast NoSQL Database**.

A managed, distributed database designed to work at scale. AWS looks after the database servers.

> I need fast reads and writes. I can live without SQL for this one.

## Messages and integration

Sooner or later, distributed applications stumble on a universal truth. **Sometimes it’s easier to leave a message than to wait for the other system to pick up.**

That’s where queues, events and messaging come in.

### SQS

I’d call it **Amazon Queue**.

It’s a queue. One component leaves a message and another picks it up later.

> Get to this when you can.

One of the simplest and most useful ideas in distributed systems. The message is a unit of work waiting for a consumer. You can leave WhatsApp, text messages and email out of it.

### SNS

I’d call it **Amazon Publish This Everywhere**.

You publish a message once. Several subscribers can receive it.

> Something happened. Tell everyone who cares.

### EventBridge

I’d call it **Amazon Something Happened**.

An order came in. A file finished processing. A deployment completed. A payment went through. Other systems can react to the event.

> When X happens, anyone interested can do Y.

## Containers

Naturally, AWS needed several different answers to one question.

> Where do I run my container?

### ECS

I’d call it **Amazon Run My Containers**.

You supply the containers. AWS coordinates where and how they run.

> I’ve got Docker. Can I run this on AWS without committing to Kubernetes?

ECS.

### EKS

I’d call it **Amazon Kubernetes**.

AWS manages Kubernetes for you.

> I want Kubernetes.

EKS. A quick reminder that the sentence above and the one below mean different things.

> I want simplicity.

### Fargate

I’d call it **Amazon Containers Without Thinking About Servers**.

Run containers without having to pick and manage the servers underneath them.

> Just run my container.

## Deployment and infrastructure

At some point somebody realized that clicking around the console fifty times was a bit thin as an operations strategy.

### CloudFormation

I’d call it **Amazon Infrastructure Definition File**.

Describe the infrastructure and AWS tries to build it for you. Servers, networks, databases, load balancers, permissions and other services.

> I want to specify what my infrastructure should look like so I never have to click through all that again.

Some of us have taken it a little further.

> YAML runs my data center now.

### CodePipeline

I’d call it **Amazon CI/CD Pipeline**.

String together the build, test and deployment steps.

> Every time someone commits code, I want a whole sequence of things to happen.

### CodeDeploy

I’d call it **Amazon Put This Version Into Production**.

Roll out new versions of an application to the environments where it runs.

> The new version is ready. Get it onto the servers without making a whole ritual out of it.

### Elastic Beanstalk

I’d call it **Amazon Please Deploy My App**.

Hand over your app and the service sets up much of the infrastructure it needs.

> I have an app. I was hoping to skip the part where I draw subnets.

Beanstalk tries to help.

## Data

Collect enough data and AWS has a whole new set of services for you.

### Kinesis

I’d call it **Amazon Firehose of Events**.

Takes in large, continuous streams of telemetry, events, logs, clicks, sensor readings and transactions.

> There’s an awful lot of data coming in. It’s still coming.

### Redshift

I’d call it **Amazon Data Warehouse**.

Store and query large volumes of data for analysis.

> We’ve got a lot of data and now somebody wants a dashboard.

### Glue

I’d call it **Amazon Data Plumbing**.

Helps you discover, prepare, catalog and transform data.

> The data’s all over the place. We need to turn it into something we can use.

Oddly enough, this is one of the few names that makes sense. It’s glue.

### Athena

I’d call it **Amazon SQL Over Files**.

Run SQL queries against files in S3.

> Can I query this pile of CSV and Parquet files without spinning up a database?

Yes.

## Backups and files you may never want to see again

### Glacier

I’d call it **Amazon Put This Somewhere Cheap**.

Long-term archival storage.

> I have to keep this for years. The odds of anyone opening it tomorrow are slim.

Perfect for `backup_final_final_agora-vai_2019.zip`.

## Corporate networks

AWS has services for companies that still have data centers. In other words, just about any company big enough.

### Direct Connect

I’d call it **Amazon Private Cable To AWS**.

A dedicated connection between your infrastructure and AWS.

> I’d like something besides the public internet connecting my data center to AWS.

### Storage Gateway

I’d call it **Amazon Cloud Storage Pretending To Be Local Storage**.

Bridges local systems and AWS storage.

> My old systems expect the storage to be here. I want the data over there.

### WorkSpaces

I’d call it **Amazon Remote Desktop**.

A virtual desktop hosted on AWS.

> I need to give someone a company computer without physically handing them a computer.

## Security

Once you’ve built all that, one small question comes up.

> Is it secure?

AWS sells a few answers to that one too.

### WAF

I’d call it **Amazon Web Request Bouncer**.

Inspects HTTP requests and can block unwanted patterns, including suspicious traffic, bots, attacks and repeated attempts.

> Before you let that request reach my app, see if it looks like a terrible idea.

### Inspector

I’d call it **Amazon Security Inspector**.

The naming committee came close with this one. Inspector looks for vulnerabilities and security issues in your workloads.

> Take a look at this and tell me where I might be in trouble.

### Secrets Manager

I’d call it **Amazon Please Don't Put Passwords In Git**.

Stores passwords, tokens and other credentials.

> Where should we put that password that definitely shouldn’t be in the `.env.production` file we sent over Slack?

Here.

## Services to manage all the services

This might be my favorite category. AWS got powerful enough to get complicated. Then it built services to help you manage the complexity of the services it had built.

We’re getting into philosophy here.

### CloudWatch

I’d call it **Amazon Metrics, Logs and Alarms**.

Metrics, logs, alarms and dashboards for your applications and infrastructure.

> I’d like to know something broke before the customer calls me.

### CloudTrail

I’d call it **Amazon Who Did That?**

Records activity in your AWS account. Who called that API? Who changed that setting? When?

> Who touched this?

CloudTrail really comes into its own the moment you hear these words.

> I didn’t change anything.

### AWS Config

I’d call it **Amazon What Changed?**

Keeps a history of resource configurations and evaluates them.

> It worked yesterday. What changed?

### Trusted Advisor

I’d call it **Amazon You Are Wasting Money Here**.

Reviews your environment and recommends ways to improve costs, performance, security and more.

> Are we paying to keep anything running that nobody uses?

Quite often, yes.

## Why the joke works

EC2. S3. SQS. SNS. ECS. EKS. SES. RDS. IAM. VPC.

Here’s something you can say in a perfectly serious meeting.

> Put the ALB in front of ECS inside the VPC, use IAM to access S3, send events through SNS to SQS and monitor the whole thing in CloudWatch.

And nobody calls the police.

After a few years, it sounds perfectly normal. What interests me more is how we got there.

**Cloud computing gave us an abstraction for just about every operational problem we ran into.**

Servers became a service. So did disks, queues, DNS, databases, caches and load balancers. Then logs, secrets, events and permissions. Even managing the services became a service.

That gives us an extraordinary amount of power. It also explains how cloud architectures can get extraordinarily complicated.

## I still start with the same question

When I’m looking at an AWS architecture, I try to forget the product names for a few minutes. “Should we use EventBridge, SNS or SQS?” can wait.

> What problem are we trying to solve?

Do we need a queue? Are we publishing an event? Do several consumers need to hear about it? Are we trying to decouple two systems? Does something need to run later?

Once I know that, I go back to the catalog.

Maybe the most useful version of **Amazon Web Services in Plain English** is the short one.

- **EC2** is a server.
- **S3** stores files.
- **RDS** gives you a relational database.
- **SQS** is a queue.
- **SNS** distributes messages.
- **Lambda** runs functions.
- **CloudFront** is a CDN.
- **Route 53** is DNS.
- **IAM** controls who can do what.
- **CloudWatch** helps you figure out what’s going on.

And AWS?

Maybe they should’ve called it **Amazon Datacenter as an API**.

Marketing would probably have found that too simple.
