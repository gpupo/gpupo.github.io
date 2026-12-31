# When the scam starts with an invitation to the board

Published: 2026-12-08
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/when-the-scam-starts-with-an-invitation-to-the-board/
Language: en
Portuguese original: https://www.gpupo.com/posts/quando-o-golpe-comeca-com-um-convite-para-o-conselho/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-12-08
Tags: Information security, Social engineering, Artificial intelligence, AI Agents, OSINT, Digital fraud, Governance

---

*Board Recruitment Scam: How public professional information, recognition and financial expectations can be used in social engineering attacks.*

<figure class="editorial-photo">
  <img src="/assets/images/quando-o-golpe-comeca-com-um-convite-para-o-conselho/board-of-directors.webp" alt="Board members sit around a long table in a meeting room." width="768" height="1024" loading="lazy" decoding="async">
  <figcaption>The Center for Interfaith Relations board in 2013. This meeting was unrelated to the invitation discussed here. Festival of Faiths / <a href="https://commons.wikimedia.org/wiki/File:Center_for_Interfaith_Relations_Board_of_Directors_meeting_April_25%2C_2013.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Uncropped WebP copy.</figcaption>
</figure>

In December 2026, I received an email from a supposed executive recruiter interested in my participation on a business board. The indicative annual remuneration varied between R$350 thousand and R$1.6 million, and could be higher depending on the responsibilities assumed.

The message mentioned my career as CTO and CEO, my work in software strategy, technical governance and applied artificial intelligence.

It wasn't a generic job offer. It was an opportunity built around my professional profile.

The subject aroused my interest for another reason: to investigate how this type of approach can work as a social engineering mechanism.

## The executive recruitment scam

There is a type of fraud known as *Board Recruitment Scam*, aimed at executives, businesspeople, consultants and professionals with experience in leadership positions. [Navigate Forward describes this approach pattern](https://navigateforward.com/board-recruiting-scams-alert/), which starts from an invitation to a board and can evolve into charging for professional materials.

Unlike traditional job scams, the victim does not need to be looking for work. Contact can happen precisely at a time of professional stability.

The supposed recruiter presents an opportunity to participate in an administrative or advisory board, generally associated with elements such as:

- High remuneration;
- Confidentiality of the selection process;
- Participation in strategic decisions;
- Recognition of professional experience;
- Possibility of shareholding;
- Access to a network of executives and investors.

These elements are also present in legitimate recruitment processes. It is precisely this similarity that makes fraud difficult to identify.

## When the victim has already provided the necessary information

For years, we have been building our professional digital presence. We publish articles, update CVs, describe projects, share experiences and participate in events.

This information helps customers, partners and recruiters understand our operations.

They are also available to people with bad intentions.

A public professional profile can reveal:

- Previous experiences;
- Technical skills;
- Professional interests;
- Market positioning;
- Business relationships;
- Recent projects;
- Vocabulary used by the professional himself.

The attacker does not need to invent a completely new story. You can construct a narrative using true information.

A message that accurately acknowledges our experience tends to receive different attention than one that we immediately classify as spam.

## Artificial intelligence reduces the cost of personalization

Personalized social engineering is nothing new. What is changing is the ability to do this work at scale.

Language models can be used to analyze public professional information and produce messages adapted to different profiles. My reading is that this capability reduces the effort required to prepare a custom approach.

The same fraudulent operation can involve a financial director talking about financial governance, a CTO talking about technological risks and a commercial executive talking about market expansion.

Each recipient is given a seemingly specific opportunity.

I have no evidence that the message I received was produced by artificial intelligence. The case, however, illustrates the type of customization that these tools can facilitate.

The quality of writing alone is not a sufficient criterion for evaluating legitimacy.

## The first message does not need to contain a threat

An interesting aspect of the email I received is that it did not present an immediate technical threat.

There were no executable attachments, payment requests, password requests or threats of loss of opportunity.

There was just an invitation for a conversation.

I analyzed the original message file, including its SMTP headers. The main authentication mechanisms showed positive results:

| Mechanism | Result |
|---|---|
| SPF | PASS |
| DKIM | PASS |
| DMARC | PASS |

The message had been transmitted through the Gmail infrastructure.

This demonstrated that the email's authentication checks had passed, but did not prove the declared professional identity or the sender's connection to the company presented.

The alleged partner of an executive recruitment company used a free Gmail account, despite providing his own institutional domain.

I also identified an invisible message opening tracking pixel.

None of these elements, in isolation, proves fraud. However, they need to be considered in the context of the approach.

**Authenticating an email is not authenticating a trust relationship.**

## The curriculum as a monetization opportunity

One of the documented variants of the scam happens after the candidate shows interest.

The recruiter identifies an alleged inadequacy in your professional documentation. It could be a resume that does not meet international standards, the absence of an executive biography or some certification required to participate on boards.

The candidate is then directed to a service provider who promises to solve the problem.

The professional opportunity now depends on payment.

In 2019, the [Federal Trade Commission (FTC) in the United States announced a lawsuit](https://www.ftc.gov/news-events/news/press-releases/2019/02/ftc-halts-fake-job-opportunity-resume-repair-operation) against companies accused of offering non-existent executive opportunities and misleading resume preparation services. According to the FTC, candidates prepaid between $1,200 and $2,500 for resume and recruiting services, according to its [alert to candidates](https://consumer.ftc.gov/consumer-alerts/2019/02/job-seekers-avoid-executive-placement-scams).

The value of the promised opportunity can change the perception of the cost of the service.

An expense of a few thousand reais may seem small when compared to the expectation of an annual salary of more than one million.

The product being sold, in this case, is not necessarily the resume. It is the expectation of access to opportunity.

## Confidentiality as a protection mechanism

Legitimate executive recruiting processes may require confidentiality.

A company may be replacing an executive, reorganizing its board or preparing a strategic change that has not yet been announced to the market.

However, there is an important difference between preserving the identity of the hirer and preventing verification of the recruiter's identity.

A legitimate recruitment company must allow its existence, its representatives and its communication channels to be independently verified.

The confidentiality of the mandate should not make it impossible to validate the company responsible for the selection.

When this happens, confidentiality can stop protecting a business operation and start protecting the narrative presented to the candidate.

## The attack happens in layers

Not every social engineering attack seeks to obtain money or credentials on the first interaction.

An initial approach may be aimed solely at establishing trust.

The interaction can evolve into requests for CVs, professional references, personal documents, business information or registration on recruitment platforms.

Each new request seems reasonable when considered individually.

The problem appears when we look at the process as a whole.

In my assessment, this progression also represents a challenge for automated security systems. A message analyzed in isolation may seem harmless, while the sequence of interactions reveals suspicious behavior.

## The challenge for security agents

I have been exploring the use of artificial intelligence agents to assess the risk of scams.

This case helps to understand why an agent of this nature should not limit itself to the technical analysis of a message.

A more comprehensive investigation needs to consider different dimensions:

| Dimension | What to investigate |
|---|---|
| Technical authenticity | Headers, SPF, DKIM and DMARC |
| Identity | Existence and professional relationship of the sender |
| Infrastructure | Domains, certificates and registration history |
| Reputation | Independent references and complaints |
| Context | Compatibility of the approach with the recipient |
| Persuasion | Exclusivity, recognition and financial expectations |
| Behavior | Evolution of requests during the interaction |

The result should not necessarily be a binary classification between legitimate and fraudulent.

In many cases, the most useful response is to identify a set of risks, spell out the available evidence, and indicate what checks are still needed.

A security agent also needs to know how to recognize what he was unable to verify.

## How to check an opportunity

Before moving forward in an executive negotiation received by an unknown contact, I consider it important to adopt some practices:

- Independently search for the recruitment company;
- Check the recruiter’s professional history;
- Confirm your link through an institutional channel;
- Investigate the age and reputation of the domain;
- Avoid sending personal documents prematurely;
- Do not use links received to authenticate personal accounts;
- Be wary of payments required as a condition to continue in the selection process.

The [Association of Executive Search and Leadership Consultants (AESC) maintains specific guidance on executive recruitment fraud](https://www.aesc.org/recruitment-fraud-alert/).

The existence of an institutional website, a professional profile or a technically authenticated message does not eliminate the need for these checks.

## Professional recognition as an attack surface

There is a difference between a message that tries to scare its recipient and one that tries to value them.

We are used to identifying scams associated with threats, unexpected charges and urgent situations.

But there are also approaches that explore recognition, belonging, ambition and professional expectations.

In the case I investigated, I found characteristics consistent with documented executive recruiting fraud. I did not, however, find enough evidence to say that that specific opportunity was fraudulent.

My decision was not to move forward without independent validation.

The lesson that remains is that digital security cannot be limited to protecting devices, credentials and networks.

Our professional identity, our reputation, and our expectations also constitute attack surfaces.

And sometimes an attack begins with a message that appears to simply acknowledge the value of our work.

## References

- Federal Trade Commission — [*Job seekers: Avoid executive placement scams*](https://consumer.ftc.gov/consumer-alerts/2019/02/job-seekers-avoid-executive-placement-scams).
- Federal Trade Commission — [*FTC Halts Fake Job Opportunity and Resume Repair Operation*](https://www.ftc.gov/news-events/news/press-releases/2019/02/ftc-halts-fake-job-opportunity-resume-repair-operation).
- AESC — [*Recruitment Fraud Alert: What Clients and Candidates Should Know*](https://www.aesc.org/recruitment-fraud-alert/).
- Navigate Forward — [*The Rise of Board Recruiting Scams: What Executives Need to Know*](https://navigateforward.com/board-recruiting-scams-alert/).
- Fast Company — [*These costly recruiter and resume writer scams are targeting executives*](https://www.fastcompany.com/91611875/these-costly-recruiter-and-resume-writer-scams-are-targeting-executives-technology-recruting-resume-scams).
