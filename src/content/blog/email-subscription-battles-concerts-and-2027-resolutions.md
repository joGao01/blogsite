---
layout: blog
title: Email Subscription Battles, Concerts, and 2027 Resolutions
description: "In which I complain about my difficulties setting up email
  subscription for my blog and my experiences with Terminal 5. Also: 2027
  resolutions "
pubDate: 2026-12-31T22:54:00.000-05:00
tags:
  - Life
heroImage: /images/blog/pxl_20261216_232748887~2.webp
---
## Setting Up Email Subscription for my Blog

After much nagging from various people, my blog finally offers interested readers the option to receive updates straight to their inbox.  One of my friends, upon hearing this, said, “I just don’t understand how people deal with random shit in their email inbox like that,” and then tried to preach the virtues of an RSS feed, which unfortunately fell on deaf ears. The average person in 2026-soon-to-be-2027 does not use RSS. Sorry buddy. 

However, for the two nerds who are interested, my blog does have an [RSS feed](https://this-couldve-been-an-email.com/rss.xml).

Setting up email subscription for my blog was kind of a pain in the ass, of which all my problems seemed to stem from the fact that I didn’t have a custom domain.

I use [Kit](https://kit.com/) (fka ConvertKit), which is one of the options frequently [touted](https://www.reddit.com/r/astrojs/comments/1m4rfys/looking_for_simple_free_service_for_mail/) for having a generous free tier, allowing users to have up to 10k subscribers. That’s a big number. 

![](/images/blog/screenshot-2026-12-31-220420.webp "You can scroll down and see it in my footer")

However, the caveat with Kit and similar services is that you’re expected to have your own custom domain. Let me explain why: 

1. Any email provider worth their salt enforces [DMARC](https://dmarc.org/wiki/FAQ#Why_is_DMARC_important.3F) checks, a security protocol that exists to prevent bad actors from spoofing email domains. 
2. Emails sent via email marketing platforms like Kit from domains that aren’t DMARC verified, including freemium emails like Gmail and Yahoo, will get sent to spam by your email provider. 
3. In order to have a domain that is DMARC verified, you need your own domain.

[Buttondown](https://buttondown.com/blog/sending-email-address), a similar email newsletter service, does not require DMARC verification through a custom domain. They allow users to send newsletters through Buttondown’s own domain, buttondown.email, which is already DMARC verified. The tradeoff is that the free tier only supports up to 100 subscribers before you have to start giving them $90 a year.

So I coughed up the $10 for a domain on Netlify for the next year, which is why my blog url is \[https://this-couldve-been-an-email.com/](https://this-couldve-been-an-email.com/) now. And then I found out that in order to complete the verification process through Kit, you need to be able to receive a confirmation email at your custom domain. And unfortunately Netlify does not offer email hosting or email forwarding. 

So I had to set up some more stuff in order to forward emails from my custom domain to my Gmail address through [ImprovMX](https://improvmx.com/). It took a whole weekend to rig this whole thing up in between my dillydallying and lollygagging.

![](/images/blog/screenshot-2026-12-31-220736.webp "Configuring all this shit was a pain in the ass")

**Tl;dr** if you have a custom domain with email hosting or forwarding already, it will be much easier for you to set up email subscriptions. If you don’t have or want a custom domain, consider Substack or Buttondown instead. Frankly, Buttondown’s limit of 100 subscribers would probably be sufficient for me for many more years, but I was experiencing sunk-cost fallacy by having already created an account on Kit. 

## I Started Going To Concerts Again

My return to a state of gainful employment has allowed me to resume partaking in one of my favorite pastimes: going to K-pop concerts. 

![](/images/blog/pxl_20261110_235533374~2.webp "Photos taken seconds before a man on a bike who would never have heard of Ten in a million years asked me who was performing at Terminal 5 that night")

Between November and December, I attended three concerts, two of which were at [Terminal 5](https://maps.app.goo.gl/E1s1ViTtUQjtjHJB8), which is easily one of the worst music venues in NYC. Terminal 5 is a multi-floor standing-room only venue in Hell’s Kitchen that is notorious for its horrible sightlines and its propensity to sell too many tickets. \[Its listed audience capacity of 3000](https://en.wikipedia.org/wiki/Terminal\_5\_(venue)) is likely based on the square footage of standing space available on its combined ground floor and two upper balcony levels. This square footage measurement does not take into account whether you will be able to see the stage at all.

This [Paste article](https://www.pastemagazine.com/music/terminal-5/5-reasons-why-terminal-5-is-new-yorks-worst-music-venue) sums it up best, though you might want to turn on your adblocker before clicking the link:

> While many other venues, especially ones of that size, have floors that slope downward toward the stage, Terminal 5’s GA section is completely flat, making for minimal visibility, especially if, like yours truly, you’re on the shorter side. You could always try your luck on one of the balconies, but unless you’re at the very front up against the railing, your view is likely to be just as obstructed. 

I was there for [Ten’s](https://open.spotify.com/artist/3Q5Qep7ytrjVleNnMnntgQ) album showcase on 11/10/2026 and again for [XLOV’s](https://open.spotify.com/artist/2b8aDRZFgUGWiUGchpWsyC) North America tour on 12/05/2026. Indeed the sightlines were as bad as everyone reports, and it becomes evidently clear that the venue designers did not think that the audience might want to see the performer on stage. Short people like me are shit out of luck. 

![](/images/blog/pxl_20261206_000411065~2.webp "Incredible views at Terminal 5")

The sound system also leaves something to be desired. As I was listening to XLOV perform one of their slower, emotional ballad [songs](https://www.youtube.com/watch?v=YcRWLt7AZOQ), I could feel the bassline in my bones, which didn’t seem like the intended experience for the song.

That said, Ten and XLOV were both really great and seem to have had a good time performing there. However, Terminal 5 is poorly designed for live performances. K-pop tour organizers need to stop booking it for performance-heavy acts. Let it be a nightclub or a rave venue and stop torturing K-pop fans with it. 

![](/images/blog/pxl_20261111_020946650~2.webp "Doesn't look too bad in the picture, but I was holding the phone above my head, so imagine this view like 5 inches down")

The third concert I went to was the Oneus concert at Palladium Times Square. I bought a $48 ticket physically at the box office two hours before the concert to avoid Ticketmaster fees. The worst seat in Palladium Times Square is better than the average view at Terminal 5. Observe how even though I was far away from the stage, I could still see it. 

![](/images/blog/pxl_20261216_232935234.webp)

## Looking Forward: 2027 Resolutions, in Order of Achievability

### Learn to bake a second type of cookie

With much dismay to one of my friends in particular, I can only bake one type of cookie right now, and it’s this sick [decaf espresso dark chocolate chip](https://bromabakery.com/espresso-chocolate-chip-cookies/). (The recipe isn't decaf but I use decaf instant espresso.) 

![](/images/blog/pxl_20261126_144131984~2.webp)

I’m the one-trick pony of homemade cookies, and I’m hoping to change that this year.

### Go to an Olive Garden

I’ve been trying to convince my friends to do this with me for years but for some reason, the promise of unlimited breadsticks and mediocre Italian food doesn’t really compel people. I will be trying again in 2027.

![](/images/blog/screenshot-2026-12-31-222910.webp "I need to try this so bad")

### Try Taco Bell

I’m turning 28 next year, and 28 is a little too old to have never had Taco Bell. The caveat with Taco Bell is that you can’t just walk in for a work lunch. The vibes simply aren’t right, so I must also cook up the correct conditions under which to have Taco Bell. 

### Acquire a Sewing machine

Learning to sew is a somewhat tall order for a person with hobby commitment issues like me, so I figured I would set the goal lower and aim to get a sewing machine first, and then we would go from there.

### Infiltrate the NYC Fine Arts Scene

I’m half-joking because I frankly have no idea how to do this. A more reasonable goal is to start taking art classes and going to figure drawing sessions at some of the more fine-arts-adjacent institutions that the city has to offer.

### Milk a cow

This is ranked dead last because I don't remember the last time I saw a cow. A different friend planted this idea in my mind, and as a 2027 pipe dream, I would like to bring it to fruition in the coming year. A somewhat-related life goal of mine is to go to a state fair, so maybe we can make both of these things happen in one go. Surely state fairs have cows…

## Happy 2027 everyone!

![](/images/blog/goa-ea3e.webp "Trying out the mysterious kid's egg chair at Ikea")
