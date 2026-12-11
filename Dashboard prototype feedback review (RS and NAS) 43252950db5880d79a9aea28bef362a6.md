# Dashboard prototype feedback review (RS and NAS)

Summary

## Action Items

- [ ]  Update the prototype with the feedback from this session and send a revision for review tomorrow morning (Friday, December 11). JP and the prototype builder will connect first to capture all the details.
- [ ]  Frederic: send a spreadsheet with the hierarchy and labels for each page, as was done for the P&L.
- [ ]  Share the screenshots and image exchanged yesterday on the variance and plan/forecast column layout (owner not stated).
- [ ]  Add a sticky P&L column header that releases after the P&L and returns on scroll back up. Do it in React if not in the prototype. (owner not stated)

## Decisions

- Cut the "Sales, Starts, Losses and Retention" view. Replace it with a copy of the revenue-by-pillar view for processing revenue, and move the useful sales indicators to the sales analysis.
    - The page mixes cost, FTE and sales items, and sales cannot be drilled into from revenue.
- Keep the offshore and onshore headcount and FTE section on the P&L summary, with an India and Philippines offshore breakdown for NAS.
    - It is kept for standardization across business units, and the North Star may want it.
- Label percent offshore as an FTE-based figure.
    - It should be explicit in the name.
- Put Start, Losses and Net New Business at the same level as income summary sales, with no expand or collapse. Net new business goes below starts and losses.
    - They are separate indicators, not children of sales.
- Cut the working forecast from the BU dashboards and keep it on the CFO dashboard. Label the official forecast just "Forecast".
    - Phase one focuses on the closed monthly reporting package, and the working forecast is a hard requirement only for the CFO dashboard.
- Remove the thin "actual comparison, variance" header line, and cut variance percent vs. plan.
    - The line adds no value, and the BUs do not report variance percent today.
- Simplify the revenue summary page by removing the payroll, time and benefits lines between processing and non-processing.
    - Those lines already appear on the other page.

## Summary

### P&L landing page and headcount section

- The prototype builder replaced base and implementation with onshore and offshore in the headcount and FTE block. Jeanette said this is what she wanted.
    - Jeanette has about 1,600 people and about 480 offshore.
    - Jeanette suggested showing India and Philippines offshore under offshore average FTEs.
    - FTE mix would show onshore (traditional and 180P), overtime, offshore, and combined contingent or temp.
    - Onshore means living in the US and offshore means living outside it.
- The P&L rows were flattened. The expand button does nothing and will be removed.
- Variance wording will be shortened to "Var Plan" and "Var Forecast".
- Plan and working forecast columns could be grouped under a plus, like Excel column groups. The team agreed it is feasible.
    - The builder warned that too many hide and show options could confuse users.
    - Dollar and percent columns could also be toggled.
    - One participant suggested leaving the groups exposed if time runs short.
- Dollars in millions may move to one digit. Some display rules will be backend-driven and not in the prototype.
- The KPI cards should lead to detail pages with matching content. Top 10 clients is out of scope for this POV.
    - ❓ **Open question:** was there ever a click-through from the P&L revenue line to analytics? Frederic recalled one, but the builder did not and the point was dropped.

### Revenue and sales page redesign

- Drill-downs to staffing and client analysis are out of scope for the first POV.
- Frederic asked for a revenue-by-pillar view like Lyric's for processing revenue, starts and losses, replacing the sales/starts/losses page.
    - Lyric rows (payroll, time, benefits) should collapse under a plus.
    - A selector at the top could switch accounts. Three indent levels are fine if five is too hard.
- Revenue by product for RS: other products (simple step, EDC, easy pay) must appear under asset revenue and hard dollars, which sum to processing revenue.
    - Non-processing needs no product breakdown, and "Non-Processing" gets a capital P.
- Sales page: keep the GS channel total, the gross-to-net reconciliation, backlog and no-start percent. Remove the rest.
    - Duplicate the cleaned revenue-by-pillar view for sales as "sales by product".
    - The sales channel drop-down is not needed.
- Phase two backlog: a revenue breakdown (processing, non-processing, project services, set up W2) came from Frank.
- ❓ **Open question:** naming of the summary view. Options are "revenue by product", "revenue summary" or "portfolio" (NAS only). JP wants to templatize across BUs and will think it over.

### Requirements process

- The builder said piecemeal page feedback makes edits hard and asked for a definitive list of hierarchy and labels. Frederic agreed to provide a spreadsheet.

### Forecast naming and working forecast

- The working forecast is a hard requirement on the CFO dashboard because of a 10-day gap before publishing. It is not needed on the BU dashboards.
- Frederic said the database should switch working to published automatically, so users need no toggle.
- Future phases will go beyond the monthly close.

Notes

Transcript

you Hey there.

Long love.

It looks like I do not have power over the lobby if someone else can let them in.

I got it.

Hello.

Hey.

Hey everyone Let's go, Gary.

I'm sorry, Randy, what was that?

I said, "How's it going? Am I coming through all right? My internet's getting a little wonky." Yeah, you're very clear. Thank you.

I think we got...

Quorum's right here.

I'm waiting on Frederick, Gary. Yeah, I don't see her yet. Let me see if... Looks like she's on another call, but I'll ping her.

Okay.

Got a bunch of feedback from her we need to go through.

Okay.

But I can get started with one question for Jeanette.

I'm going to try to stop being her.

Yep, I'm gonna bring this up, bring my window over to here. That's one, no, that's not it. Hold on.

Stop sharing.

Share.

Jeanette.

So one of the things I was updating is we did not have a good bead on head count and FTEs in the P&L summary page. One of the things you had me to mirror the NAS tables with head count FTEs.

But you wanted to replace base and implementation with onshore and offshore. I don't think this looks right.

But this was my interpretation. This is not what you're looking for, is it?

That is what I'm looking for. Okay, okay.

Does it make sense the way it hangs together like that?

What is why?

I do not.

Nationals is a little bigger on their offshore.

Averages.

It's not needed for me.

or the percent of offshore. But if you want to keep it in standardization, that's fine.

other business units.

And the North Star may want it.

Do you have any offshore that would show up here if...

All right.

Yes, I do.

Okay.

I have about 1600 people.

I have like 480 in offshore.

Okay, so if it was zero, we wouldThis...

We're happy with one.

The line with.

All the mines that are hidden for zero.

But I think thatFor...

Just for standardization, if it's okay with you, we'll probably keep it on both.

In that section that's called FTEs offshore average, there's like onshore and offshore breakdown.

Yeah, that was the question I had, TJ.

Oh, that doesn't make sense. It doesn't make sense. So, let me give you a little background.

You could probably flip it to be the type of offshore, I mean, Let me see what I have here.

Oh, man.

So as an example, we have an India team.

And we have a Philippine team.

Um, So I'm just looking at the head count just a moment.

So You have an India offshore.

And you could have a Philippines offshore.

to tie into offshore average FTEs.

Now, it's going to be difficult when you get to Outside of the US, they might have more headcount.

when you think about ESI and stuff. But maybe for the simplistic purposes, Make Offshore average FTEs, if you can hover that 2595 and then put underneath there, India offshore.

Philippines offshore.

Okay.

We can do that.

That makes sense.

Okay. That probably would make sense on Frederic's side.

No, because I'm doing base and implementation, so I'm fine.

you You know, I have base and implementation, so I'm okay on my breakdown.

you Take that on the retirement side.

offshore FTEs take that whole section up.

For me or leave it up to you.

Does that make sense, Randy?

So you want to take all offshore FTEs?

Yeah.

Hmm.

I have just look, all right, so where it's the first section is head count.

We have two splits. Onshore and offshore, that's fine.

We have MTEs.

Yep.

Now the question there is.

When you think about our FTE makeup, you have Onshore.

FTEs.

which is a mix of traditional or 180P.

You have overtime FTEs.

You have offshore FTEs.

and you have temp FTEs, temp, contingent workers.

So, and I can share that.

I mean, Whoever's working the data flow from Hyperion over to IBM or Keshe, Can you share with him?

the mix of FTEs or do I need to share that with them?

No, we can chat.

Okay. But you understand what I'm saying. When you look at the key, you got...

You can call it onshore, which is the component of traditional and 180P.

Over time, GBF, offshore FTEs.

Um, And then contingent. Now contingent.

will be the combination of anybody U.S. contingent or offshore contingent. I think from a landing page, it can just be contingents or temps combined for both U.S. and offshore.

That makes sense, yeah.

Mm-hmm.

All right.

-That was good.

-And then what is, Randy, one other thing. The percent of offshore, what are you basing that on? Is that headcount or FTEs, the calculation?

-Yeah.

Percent offshore should be FTEs.

Maybe we need to write it in the title.

I can double check that, but...

We should add FT, yeah.

Yeah, I can double check, but I'm pretty sure it's FTEs.

Yeah, we should be explicit in the name.

Yeah, "Person defti Yoshua." Okay, I can do that.

Okay.

I guess.

I would just do it the bulk of.

onshore FTEs and offshore FTEs.

I just want to ask the ADP question here. Do we have a common definition of what is onshore versus offshore?

People that are living in the U.S. onshore. People that are not living in the U.S. offshore.

That's pretty definitive.

Yeah.

There seems though you can be particular but we's always out over time. That's the saying, right? So, um...

Okay.

That was my question for Jeanette. Now, Frederic is here. I've got a lot of questions for Frederic.

I'd like you to go back up to the top of the RS landing page. Sure. I want to take a look.

Yeah.

Not the tiles, the P&L.

Yep.

What is expand the negative?

button.

Next to income summary sales.

That is a Collapser.

Well, actually it's not doing anything. It's not doing anything. That's a good point.

I just changed this. I used to have start and loss dollars under net new business, which didn't make any sense. And so I made it back all up a level. And so we really don't need to expand and collapse. Should it be all at the same level of income? -Yes.

I think you're fine.

I would put net new business below start and losses at that point.

juncture. I think you had it that way yesterday and then it went up.

Yeah, I changed it.

I just would move it back because it's basically you look at your start, you look at your losses, and then you get to make new business because you do the start minus the losses.

Question from a hierarchy perspective, are those for line items roll-ups into income summary sales or should those be set equal with income summary sales.

Sure.

No.

Yeah.

They should be lined up.

So sales is an indicator and then start plus is their own indicator. So they don't belong to the sales section. It's not a section. Like sales is a topic, but start is another topic and loss is another topic. So there's no hierarchy between those member names.

Okay.

Yeah, we were moving that stuff around. I guess you can get rid of the minus on the income summary sales and everything goes back to the left.

Yeah, it's all to the left.

No expands.

all the same level okay Anything else you want to look at, Jeanette?

-Roll down just a tad.

Clearly, I've had no chance to go to the prototype.

It's okay.

I haven't promoted this yet. I'm still working on it, so it's not up there.

I'll Push it after this.

Go back up a little bit. Just want to check one other thing.

P&L.

Okay. Variance versus plan slash forecast. Favorable, unfavorable. Okay.

Got it.

Okay.

Should the header above the P&L not freeze as you scroll down?

Now, you can't freeze it. Otherwise, you're going to, you got all your tiles above it. I would not freeze it.

But you can't see the header for the columns as you scroll down. That was my observation.

How would you even fix that without locking something in so much up on the top.

I mean...

Well, one thing-Yes.

Are you talking about the actual plan working forecast that row?

Yeah, so If we want to do it, it is feasible.

Yes.

What we would do is make that top level sticky until you scroll past the PNL.

and then release it once you pass the PML. And then when you scroll back up, it would come back into view. That is doable if we want to do that.

I think that would be a better experience.

Yeah, I agree.

Okay.

I think I should be able to do that, JP.

It may be dodgy, but we'll get it done. Hm.

Yeah, I'll just, I'll make a note for it to, like, even if we don't get it in the prototype, we can do it in React.

Okay.

Well...

Yeah.

Well...

I've got a, yeah, I've got this.

thing where I'm afraid somehow I'm going to get my KPI stuck in between somehow.

Mm-hmm.

Like, I don't know. Like, I think I know what you mean.

You'd have to be able to get back to the cards.

Yeah. Yeah. Yeah. You'd have to be able to get to the cards. Okay. We can do that. There are a bunch of things, Frederic, that I want to go over. I'm going to share out.

Well, let me do-I'm just going to do this. It'll make my life a lot easier. Just share my whole screen as I flip back and forth.

I was taking a look at the new feedback, Frederique, and I have some questions. I think they will apply some specifically to national accounts and some across the board. But let me share out this. And so I've got some notes for myself. Over here, just so I have reference, Back up here. So some of this stuff I have done. And so looking at page two here, I've done all this now.

You were saying things like the FTE should go to a staffing analysis, the client should go to a client analysis. Those drill downs are not in scope for the first POV.

I know. So what I'm just saying is that don't take us to revenue analysis when we are in client. So remove the same.

Yeah, I did.

And then I would remove retention if you are taking us back to the revenue thing because I don't think it's useful. And then the only thing I would do is on the expense P&L, I would call it expense because...

I don't know. Expense P&L is not.

-Yeah. -Okay, cool. Yeah, that's all I was saying. The language, the way you write it.

Yeah.

All right.

Real quick, the retention KPI, I want to make sure we're aligned on that.

Okay.

I'm good. That makes sense. I mean, I don't know if everyone else is good, but I think it makes sense.

Yes.

You said remove that one?

So I have asked if possible that in my revenue analysis that you are doing right now, you have some tabs, like you have the revenue that is really well done by pillar inside Lyric.

I'm asking, is it possible that that revenue tab for Lyric? So if you go in revenue summary, Randy, the first, the first element. Yes. This one. So right now it's done for revenue, total revenue of Lyric.

-Is it possible to have the same view for starts for losses, for retention, for sales, and you would put those tab as a connection to your thing at the top.

Like the way you connect me on the sales side to the sales staff losses right now, can you connect that view to the losses basically and you would have a page that is losses just the way you are displaying revenue right now like lyric tech is 520 i would see total losses for lyric tech 1 million and That would be my loss analysis for now. The other thing I was asking a couple of times now is, is it possible to show a top 10?

The top 10 losses by client because you have access to one data, can you grab the top 10 losses and that could be an analysis that you would capture from the retention card?

Mm-hmm.

So that's what I'm saying.

You...

If you are not capable of doing it because it's too short of a time, we don't do it. But that would be a logical connection for me rather than what we are doing right now.

Randy, can you go to the sales start losses retention tab?

-Mm-hmm.

This tab is not okay.

Amen.

For now, that doesn't work. Yeah.

It's super weird. I don't know. It's a mix of things. Not all the things are okay. There's cost stuff and FT people. That's not okay. And plus you can't have the sales in the revenue.

The sales should be in the sales.

So I propose you an elegant way, you know, leverage the one page.

So what what you're looking for here No, it's just I want to make sure I understand.

Sorry.

What you're looking for here is...

Sales starts losses by lyric pillar.

Yeah, so Can you go?

Because you have another viewpoint, can you go back to the top?

on the landing page.

Then go to the sales analysis. Click "Sales Analysis" on the sales card.

And you see this thing? So I've never seen that in my life at ADP. Maybe it's bad for me, but I've never seen that. So it's a new thing, so fine.

But you know how you did all channels, like the drill down here? You have all channels and you click and you get those things. So technically, me personally, for the revenue, I'm almost tempted to ask you. You would have revenue, processing revenue, setup, starts, losses, blah, blah, blah. And I can drill down that way in the types of stuff that are revenue-related.

I don't know if you can do it that way. That's an idea. Or else you create like those pages like...

a page for revenue, a page for processing, a page for start, a page for losses, dah, dah, dah. Whatever is easiest, I don't know. But I assume it's simple to duplicate a view, right?

Mm-hmm.

Yeah.

And maybe the more ergonomic view is to have a drill down so that you can click the indicator you want to see on that view.

But basically I'm I kind of I'm.

that view on sales, sales by channel and sales by product, I think I told you to merge those two because they are kind of the same.

Kind of the same, yeah.

This one is collapsing and the other one is draining down. So I would put that view into the other page, like the total at the bottom.

Yeah, I'm going to go back page by page, Frederic, because... I know it's a lot. I've got to check them off to make sure I understand it so I can go back and make the edits. And so I'm going to go back over here.

That's why I told you if you want to do it one by two together so that I don't disturb everybody here. No, no, no, no, that's totally fine. I have to absorb it and try to understand what you're trying to say before I can even have the conversation. Some things I can do and some things I can't do.

things aren't in scope so that's what i'm trying to sort of look at so i'm going to go back um we'll go quickly i know i know everyone's on the call but i think some of it's relevant to everybody is back to here so yes the top so so This is...

Bite that guy, page four.

-Yeah, so most of this is okay except for the top 10 clients for this particular round. So I think we're okay with that. Coming down here, this is, I think I understand this, but I understand that you want to create subcategories for the lyric types, which makes sense.

-No, I think it's simpler than what you think. Okay. So you see, you go payroll, TLM, benefits, HTM, yadda, yadda, yadda.

I want you to collapse those rows together. So basically lyric tag could show up.

I do a plus and I get to see payroll time, etc. Same thing for LyricsOS. You have all the details. I want to not see them on the first look. I want to be able to see Lyric, LyricsTech, LyricsOS, LyricsConsolidated.

That's all. So it just collapses all into themselves. Yeah, and create a plus. You can open it. Okay. Yeah, that's all.

That's very simple. Okay.

Then I understand that, but then you also say over for starts, losses and retention. What are you referring to here?

So Right now, the member name you are pulling to get this is total ADP revenue, right? That's an account.

So what I'm saying is, Now I'd like to see the same view but for the account that is called processing revenue.

So basically, if you go back to the P&L, If you go back to the PNL, you know, that P&L is telling you income summary sales. So technically, the view you have created for revenue, created for that indicator that is called income summary sales.

That indicator in the revenue section that is called processing revenue, the start dollars, the last dollars. Like this, you get the detail of those indicators by pillar for lyric. Voila.

Let's start.

It just indicate the account name. You drill into a different account basically.

Does it make sense?

So And you're saying do this instead of the sales start losses and retentions page?

It's exactly the same page you have for revenue, but you take another account.

Yes.

Yes.

So just cut that page.

duplicate the revenue summary but with processing or sorry non-processing processing or processing With processing.

Processing.

I mean you could do... So it depends on how you solution for it. For me, if you had a little box at the top that enables you to select revenue versus processing, you go more faster. I don't know if it's faster or not. It's a different way to get there.

Mm-hmm.

it but If you want to do like five indentations with all those indicators, do five.

If it's too complicated for the prototype, do only three.

I'm okay. I'm just saying from a value standpoint in, If you want to give me...

or give me that for now. And at least it shows that you can get to that information.

Totally, that makes sense.

Can we look at the sales starts loss Retentions page for a second because we're going to cut this. I want to make sure that we're all good on cutting this. This view is not valuable to anyone. We can cut this.

We're talking across both boats.

Across both, yeah.

So what I gave in my feedback on those nine pages of this morning, I said I could use some indicators, but not the way it's done.

So because the sales by channel, I would not do it that way. I would remove it. And by the way, for the revenue, you cannot drill into sales in the revenue section. So sales are out of the picture here.

So that page needs to be cut. You cannot drill into here from the revenue side. It's not okay.

But you can leverage some of that for the sales area. Like what is interesting is the sales channel total. The no start is interesting. The backlog is interesting. But But it's not in the right section because it's revenue-based.

and not sales.

And this section is weird because I don't know.

we need to we need to do something about this section because that's not the natural way that the business would look at it.

Um...

I mean, at least for us.

Jeanette, does that work for RS as well, cutting that view and replacing it with basically a duplicate of the revenue analysis, but specifically for processing revenue?

you Sales analysis.

Not cutting the sales analysis entirely, but cutting the view, the sales starts, losses, and retention view.

The revenue with Yeah, go ahead and cut it.

from the revenue analysis.

We're just going to have to rethink it because revenue analysis.

And what So like, for example, with me, I got just the revenue, which is a duplicate of the landing page. Then I get revenue by product, which is good.

But again, it's not corrected because you've got to put all products within assets and all products within hard dollars for processing. And non-processing is blank.

Yeah. Revenue by product doesn't work for me. I kind of renamed it revenue by type and gave you the revenue by type, but I believe that you may add the revenue by type in the income summary for RS. So, No.

Yeah, this page is not okay. I think I told you Randy, it doesn't work.

Because it's a mix between pillars and then the other revenues are not by pillars. So it's like, you don't know really what you're looking at.

Yeah, so this is my general concern is that, you know, we're building pages, we have them in place, we recognize that some of them are not positioned in a way that they make sense to you.

Oh, my God.

What I do need is a final list of what these things look like, right? And so if it's going to be revenue by type, I really just need a spreadsheet that has the hierarchy and the labels that go along with them. What I'm finding right now is confusing is that we're looking at individual pages and saying not right it should be this row and this row and this row and what i need is a more definitive answer from a requirements point of view because it's really difficult in the design to negotiate requirements right is that i'm building these pages i'm building the tables as best my knowledge at the time and then i'm getting feedback on them the feedback is is either rejiggering the whole thing completely or it's changing a couple of rows within it or there's conceptual things that aren't being transposed or conveyed in a way that makes sense to people.

So I'm finding it hard to make edits because They're kind of bits and pieces all over the place.

I can give you spreadsheet on this.

Yeah, because I want you to get exactly what you're looking for. And the best way for me to translate it into the experience is if I know exactly what the top point, what the page is and what the underlying, you don't have to give me the data. You don't have to give me the variance comparisons. What I would be the best way to do this is just give me the hierarchy of the things that you want to, things to look under a given section.

trying to unpack the relationship between everything. And I could probably spin that out pretty quickly.

JP, does that make sense to you?

Yeah, absolutely.

Yeah.

I think this is good.

I think we have, I'm glad we were able to come to a direction on the sales search loss retention. That's great.

Yeah.

We know what to do with processing revenue.

I think revenue by product we could use a little bit of guidance on. It's a bit difficult because revenue by product is part of the scope and for RS it makes sense.

because we're doing all of RS's products, but the only product we're doing for NAS is the Lyric product.

It's cleric.

Yeah.

So I think that's why it looks a bit weird.

But that's...

No, but that's not so...

We have pillars in our...

So the revenue page you have, you see payroll time benefits. Those are flavors of this offer So you have something.

Mm hmm.

Um Anyway, okay, I will provide the same way I did the P&L, I can do the other ones, right?

Yeah, that would be super helpful, Frederic. I appreciate it. Sometimes negotiating requirements in the design takes It's hard to get it right when there's a lot of moving parts.

And I want it to be right.

Very much right.

While you're on the revenue byproduct, can you flip through the RS and I'll give you the recommendation.

Yep.

So where you see other products, simple step EDC, easy pay.

Yeah.

Those have to be replicated in the asset revenue and the hard dollar, and then you have no other products.

All of our product has to be.

shown in asset revenue and in hard dollars. That equals processing revenue.

that we don't have any other product. -Okay.

Gotcha, that makes sense, Janette. So we got to move these guys into up here as well.

Yes.

Yep. Does everybody live in hard dollars and assets? So I can just simply add, duplicate them and put them inside those expands. Yeah.

Yeah.

Okay, that makes total sense.

Okay, what else do we want to look at? I think I can continue to go through feedback.

-Jeanette, Jeanette, on this--All right, sorry.

Brady, go back to your notes. If you scroll down, if you see at the bottom, the non-processing revenue, it has more detail. And it doesn't need to be byproduct.

If you just want to show.

the processing revenue by product That's fine.

you don't need to do byproduct in non-processing. Mm-hmm.

you just need to put data there if you're trying to tie to total revenue Okay. You have no data or data in the world.

Yeah, that makes sense.

Janet, I was going to ask you on that line, do you want it bold because everything else is bold?

they're both non-processing rope so yes total revenue processing and non-processing.

Bye.

Is it a capital P on non-processing?

Sure. Make a capital P for non-processing.

Thank you.

Okay, let me go back to my screen. I want to make sure I get everything I can.

Over, pretty good. Cut. Coming down.

We got that one.

This one...

That's the revenue by type. That's the revenue by product that I rename revenue by type so that you would have the total revenue, processing revenue, non-processing revenue, and then project services set up W2 revenue. That's the thing that Frank gave us a feedback to Daniel that he wanted to see that break up for the revenue so I don't know if you guys digested it or said no it's not for this phase it's gonna be the next phase Oh.

But that was the breakdown we wanted for revenue, basically.

Question.

Yes.

Would it drive you absolutely crazy if it stayed revenue by product for consistency?

It's not Torp.

I'm just concerned.

So I think what you can do if you want to do that, you rename revenue summary revenue by product and you take this one and you rename it revenue summary.

Because if anything, the bipolar view, which is sitting in our new summary, is more a product view than anything.

Good night.

because it breaks down lyric product into the subproducts.

Yeah, I can see it.

Yeah.

That That does make sense. Okay.

Yeah?

Okay.

So this one goes to review by Yeah.

I'm thinking about this in a cross-BU way.

so that we can templatize Um... Um...

We would call it portfolio in NAS.

That would be our portfolio view of the lyric revenue.

Which one would be the portfolio view?

This view that you are showing right now, that would be a portfolio view.

A summary?

Yeah.

But you can call it by product if you want. That's fine.

um Jeanette, do you have any thoughts on the naming convention here?

Is portfolio view a language that You use an RS as well.

I'm just trying to templatize as much as I can.

RS is not a portfolio.

It becomes a portfolio in the North Star when you add up SPS, IS, RS, and WorkMark.

Got it.

We're just, we don't have regions like nationals, if you will, lines of business.

Yeah.

Okay.

Um...

Randy, let's noodle on this a bit.

Okay.

I'm trying to figure this out.

I'm I want to push towards templatization as much as we can.

If it doesn't make sense, it doesn't make sense, but we'll middle on it.

And sorry, what were the other feedback on that page beyond just the title?

Okay.

Got it. Yes. So most...

Oh So it's really down into the revenue types.

So for me, you could call it revenue summary if you want. It's the type of revenue processing and non-processing.

for xr is it set up w2 like it's the revenue detail like what what is it made up of right so That's it.

Yeah.

Yeah, this was the feedback we got from Frank.

This is in our backlog for the phase two.

We just didn't have room to add it into the phase one.

Okay, so basically what you need to do here then is I would not I would not break apart the processing into payroll time, benefits, and all those things because we have it on the other page anyway.

So I would just leave it at processing and get rid of all the other lines that are in between processing and non-processing.

Okay.

you Okay.

That's easy enough.

Does non-processing have subcategories as well?

You just keep the processing, non-processing, and what you have below the non-processing right now, which is set up, you keep that. But you remove anything between processing and non-processing.

Okay.

Sounds good.

All right.

Okay. This one.

So basically, the stuff that we have in sales right now, is not necessarily what we should have.

So I was thinking that some of those indicators that you add on this page, you could keep for sales. But then the ones that are interesting would be to have the...

the GS Shell Cell Channel.

That's a number that we go by. And then the reconciliation of the sales from gross to net.

Then you get the backlog and the no-stop percent and all the things that you add already.

So we just move these over to the sales analysis instead of having a sales starts, losses and retentions view.

Honey?

Exactly, exactly.

So you can reuse some of that page.

You'll reuse some of that page, rename it sales analytics or whatever name you want to put, and then you would have the The total GSL channel, the reconciliation growth to net sales are And then the backlog and the ratios that you add on this page for ND percent and no-start percent.

Some of it you have, you get it that some things are on this page.

But some other stuff do not apply at all.

But we said, JP, we're planning on...

getting rid of the sales start losses and retention tab now And then moving everything over to sales.

Yeah, we're gonna cut.

Not everything, just these ones that Frédéric called out here.

Yeah, and then just putting it...

The rest we can cut.

I want to leverage this page just to keep those indicators that are written on the PowerPoint, the GSE channel.

the gross to net and then the back.

Okay. Okay.

You can get rid of the rest like the RSNAS thing.

I uh...

Or if you want to keep it, you put it at the bottom of the silver channel. I can tell you that.

I wouldn't know how to check it.

Ahem.

I will write something better.

Okay.

Um...

-This stuff is, yeah, it's what I told you earlier. It's the same thing. Those two pages are the same stuff, right? Yeah. So if you wanna keep it, you push the second page into the first page so that you have a total and then you're fine and you get rid of the second page. And you can replace that second page with the one that we just talked about.

Right? Yep.

And the one thing I was asking and you seem to have said yes, is that, uh, page of revenue by product that you are renaming, the revenue summary that you're going to rename revenue by product. Can you do a duplicate in the sales section so that we have that same view?

For sales.

It's like instead of the sales analysis, just do a sales by pillar.

So When you are in the revenue, again, the revenue summary that has the stuff by pillar, which is lyric tech with payroll time benefits like this thing.

-Mm-hmm.

Can you also take this page and push it to the sales, but it's not going to be revenue, it's going to be the sales.

Just like that. So you want the same hierarchy but with sales numbers? Yes.

Okay.

Once you have cleaned up this one and you have grouped the lines and all that, then you can duplicate and do the sales.

on that format and push it into the sales reporting.

And I would call it sales by product, whatever the name you'll retain on the revenue side, you do the same name, but sales.

Does it make sense?

Yeah. You guys kind of have that on the RS sales analysis.

I'm going to show Frederique that, see if that's what she's looking for too.

Sure.

So I have channels by product, and then I have sales by product, second tab.

Hm?

That's what I'm trying to do, leveraging the other structure, basically.

Yeah, so that's a very similar concept, sales by product next to sales by channel.

But wait a sec, the thing is that that old channel on the top, for me, I don't use that, like that thing.

I cannot do it. I cannot. See that, that, you have, I don't do that.

Is...

you Yes.

Jeanette, is Sales Channel useful to you?

But because you already have it detailed, I don't need that drop down.

Okay.

Yeah, the drop, yeah.

You don't need the drop down. Yeah.

Yeah.

Okay.

because it's just collapsible down below For me, that view is a supplemental view that we have not used before.

Okay.

Yeah.

Can we keep going?

Going down.

Okay, some of these are leftover from the first one. Frederic, all these I've taken a look at, most of these are done. Some of them will be included and some of them won't. This, when it comes down to the KPIs, I think you recognize. So JP, this is the KPI page where she's looking for additional content within, Are you looking for this content in the KPI card or you're just saying this should live on the drill down for the KPIs? I think we have dealt with it because what you...

As I was telling you...

10 days ago, I said the sales analysis when level done is not okay because we don't get the information that we would need. So I think we have dealt with it in the conversation Over the last 10 minutes.

you know, my comment about, can you integrate top 10 clients? I think I heard from you. No, not in this POV. So that's all. That's what I'm saying is when you click those cards, you would like to go to places that have those contents. So that's the content that should be attached. That's more or less what you were showing with the different, you know, tabs in your views. That's the tab. The content type is the tab that we should be able to get.

But I think we are, you know, like that was 10 days ago. So I think we are good with that. You're right. Every KPI card should lead to an associated, associated, Yeah.

The question I have, I think at one point when we were in the P&L and we were clicking sales, we were able to go to the sales detail.

Is it still the case or not anymore?

Sales detail? I don't think I had that. JP, we didn't have a sales detail, did we? Or the revenue, you know, you are clicking the...

the line on the PNL and it was taking you also to the one level down.

So right now you can get it from the card, right? But in the past, when you were in the PNL, you couldn't from the PNL get into the card, the one level down as well?

Hmm.

No?

-We we I think in early iterations, we had a click through from revenue analysis to the GL, but we moved the GL into its own button.

The Pianel Okay, now I think I'm talking about something different.

So when you were in the P&L and you were on the revenue line on the P&L, you were able to go to the analytics of the revenue.

But maybe I'm wrong.

Hmm.

I must have dreamt about it.

No, I don't.

Okay.

I'm going to keep going. I got you.

Go ahead.

The one thing about the dollar million, is it possible to have only one digit? Like right now you have two digits, so can we change that stuff? Yeah.

Some of the stuff is going to be driven by rules in the backend and some of those features won't be in the prototype, but I think we'll capture those rules to make sure the display is correct.

And can we get, so I think, Like that line that says actual comparison, variance, all that. I don't think it's adding any value.

So can we get rid of that line?

I can get rid of that line if it's not providing value to you, but it's consistent across all the periods. So I could take it out. It's not a big deal. But do we think, Jeanette or TJ, you feel like that could go away?

It can go away.

We're talking about the one with the lighter weight, right?

Yeah, okay, I'll pull it.

Yeah.

Yeah.

The top line.

Yeah.

This one.

Yeah, we'll pull that.

And then so I I don't see the gross...

anymore on that view that you are showing.

Okay, so I think To make stuff less wordy, you could say variance, favorable and favorable, because technically you only have variance on plan or forecast.

So it's kind of obvious that it's going to be versus plan or forecast because after it's year over year, right? Year over year is not variance. So like this, you get rid of two words and then you don't have to worry about if you are in a plan or in a forecast or whatever. Yeah, yeah, that makes sense.

Do you think it makes sense to still have the dividers between actual planned and working forecasts and the variances themselves, and then maybe throw a line to the right of the variance before you get to growth? Do you think those lines are important?

So I think the one thing we are trying to tell you is that what we would like is that comparison section that you have planned working forecast, we'd like to hide those columns basically, and just display the variants to plan, the violence to forecast when we start to have a forecast year over year and year over year percent. I think that's what we are trying to get to, but we don't know if you are able to get to that.

The other thing is I know it's a lot.

you I wonder if I should share that image I shared with y'all yesterday.

Jeanette and Frederique, the one that...

You can share that and any of the screenshots that we exchanged yesterday, I think.

Okay, because that might make it a little bit more direct.

Yeah.

I'll pull that up.

Cool.

Can you...

Sorry.

I've got a goldfish memory now. What's under the remove bars?

Is this a static or can we drag those?

Is the person percentage is the percentage?

This is...

Oh, it's the percentage.

Got it. So we just want dollars. We don't care about percentages.

We want to hide them.

I mean, I don't think we need them on all the lines.

Yeah.

Either remove those or hide.

You could. Because we're not building a lot of smart logic into the period display. So I was given most of the options to display anything you might need. You could, and probably there's a little room in the header. I don't.

There's two ways you can go with this. One is you can give all that control to the filters at the top of the page where you could hide and show dollars versus percent. You could have a toggle that does that. Um... In the future, everything is going to be smartly driven and then you're going to be able to look at the prioritized.

view that you look at for that particular period. So if you're in October, it's going to look something different than if you're in July, right? And so we're going to have smart views for that, but I can build hide and show for percentages and dollars.

Additionally, I could also hide the plan in the working forecast.

I'm going to take a screen.

All right.

Can I take a screenshot of this, TJ?

Yeah.

Or I can send it.

You got it. Thank you.

I guess, yeah, what...

Me and Frederic, I haven't heard one way or the other because I haven't chased Jeanette down about it, but we don't report variance percent versus plan.

in our existing views.

Yeah.

I think that's a good candidate for just cutting then.

Mm-hmm.

We can bring in dynamic occupations.

populations in the future. But yeah, if it's not adding value, let's just cut.

But this we do need.

These just need to be collapsed under a plus, potentially.

When you say collapsed under a plus...

you Yes.

Meaning?

the columns can be hidden and expanded or what?

Okay.

like in Excel, how you can group It's the same way you deal with the rows.

Mm-hmm.

You know you'd have the plus sign. You would have the same on the column setting.

Okay.

Pick one of these.

Yep, we can do that.

As long as there's not so many moving parts, you know, when there's hiding to the left and right, there's hiding up and down, there's selections of the toggles, it can get a little bit overwhelming, but I think we can create it simply enough that it'll be easily understood. I mean, if it does create a lot of work, like you can just leave them exposed if we're getting rid of that variance percent first plan.

I would think if you're running out of time, that might be the last thing to do.

It's not so much about time. I can pretty easily add and pull it in general, but it's just a matter of is there too many options? Is it too many ways of navigating that's going to cause confusion? There's got to be a level of simplicity and easy to learn because not everyone's going to have the same level of knowledge. Knowledge that you guys I think it's not a problem. I can build it It's not a big deal.

Yep.

The other thing is the name, it says Vardaler.

versus plan or something like that, we don't need the dollar.

Maybe you just put VAR plan and VAR forecast like this. It's simpler. Trying to get those names as simple as possible so that the size of the column is not at the detriment of the length of the words that are in there, kind of, so that you can shrink those columns as much as you can to just accommodate the number.

Mm-hmm.

And I think we need to talk also about the name of the forecast that's two forecasts like there's a working forecast and there's a published forecast so i don't know um janet tj shall we call the official forecast just forecast and the working forecast wkg forecast something like that i personally hate that wk the working forecast It is not anywhere in our normal reporting.

It is...

The published forecast, whether it is October forecast, January forecast, April forecast. And the full year should be that.

We need the working...

It might be consolidations that's forcing the issue because there's a 10-day period between when y'all submit and when we publish, when the numbers get moved over. And in that 10-day period, we're working on IR decks. So we would be blind to...

the working forecast.

It is a consolidation requirement.

in a critical time.

That said...

If it's not useful to the BUs, we can cut it from the BUs.

No.

No, no, no, no.

Do we want to cut it from the BUs?

Now we are working on the working forecast as well.

The forward-looking position, this is a closed reporting package.

that we're talking about, September.

Yeah, you're right.

Yeah, yeah, yeah. If everything is in the past, of course, forecast is going to be enough.

Okay. So for me, just the names, right? Publish forecast, for me, I would use forecast and that's okay. And then working, you can add it and it's working.

Bye.

Are we agreeing on that or no?

So it's...

If we have the two.

-Yeah.

Working forecast is definitely on the CFO dashboard.

It's a hard requirement for that dashboard.

Um...

But do we need it on the BU dashboards?

Not for me, not from a closed point of view.

I'm okay to have any forecast for now. I'm okay.

Okay.

official forecast.

And yeah, Randy, I think we just, we cut that from the BU dashboards.

That all.

I'm glad that...

Free up some space right here.

-Yeah, for sure.

Yeah, I guess I didn't realize that this was ring-fenced to just doing our monthly or quarterly closes. I thought it would be used for-our IR workflows or our board decks.

For me, the way I think about it is more in the background, is that officially in the database, we are working with the working forecast. At one point, that working forecast become the October forecast, but it's in the background. The user will not need to say or to know, "Right now it's working or right now it's forecast." It would happen. You want the forecast, it's going to give you the right forecast, not something that is not the right forecast.

Right? The same way Jean-Stefan tells us, oh, we are moving the working forecast into forecast, the database would react to that and would automatically switch and you will not have to know.

Hi.

Yeah, that'd be great.

And to your point, TJ, we are expanding beyond the monthly close in future phases, but for phase one, we zeroed in on the monthly close.

Okay, cool.

It's more like if you think about you know, be your leader that will look at this thing and they would have to think, oh, they have a published forecast and a working forecast. What that stuff is, you know? So you can open up a can of worms with that thing. Ahem.

I'm all for cutting. I'm all for cutting things.

And then you don't have to call it publish forecast. You just call it forecast. You save a word. You wouldn't need the toggle at all for working or publishing because it would either be there or not there.

Okay.

I'm going to regroup and JP and I will probably connect to make sure that we get all these details in, look for a revision tomorrow morning, and we'll continue to refine this to make sure we can deliver it.

By then, day tomorrow.

Thank you.

but I'm going to leave there for now.

I got plenty.

Thanks, everybody.

Thanks, guys.

Excellent.

Thanks.

And the graphs are superb.

Thank you for the graphs.

you Thanks for making the changes, iSon.

We'd love to hear it. Bye.

Yeah, absolutely TJ. Thank you. Thanks. Thanks, everyone.

Thanks, Frederic. Bye.