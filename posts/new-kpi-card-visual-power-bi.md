---
title: "New KPI Card Visual in Power BI: Features and Use Cases"
layout: post.njk
date: 2023-06-30
description: "An overview of the new KPI Card visual in Power BI, including its features, improvements, and practical use cases for building better dashboards."
tags:
  - posts
  - powerbi
  - best-practices
  - architecture
---



*This post was written in 2023, when the new card visual was introduced. Some options may have changed in later Power BI releases.*

Power BI introduced a new card visual in a recent update, and it is one of the most awaited visuals by users. Let's take a glimpse of what this new card looks like.

![Three cards for Furniture Sales 742.00K, Office Supplies 719.05K and Technology Sales 836.15K, each with an icon](/assets/images/new-kpi-card-visual-power-bi/step-1.png)

Doesn't it look good? In old cards, it is always been a struggle to add an image and sparkline. With the new cards, you can do it just with a click. And the best part is it acts as a single visual so loading time is improved. There are cases where we want to visualize multiple cards and it should be part of a single text box or card.

## Build the card

Let's check how to do it? The first step is to create the base measures- Furniture Sales, Office Supplies, and Technology Sales. How to write the DAX using filters? If you aren't familiar with writing DAX do visit our [blog](/posts/do-we-really-need-keepfilters-dax/). Put all the measures in 3 different cards and fix the alignment. Now we will be introducing a text box with the background if needed. 

![Home ribbon with the Send backward menu open and Send to back highlighted, placed over a card group](/assets/images/new-kpi-card-visual-power-bi/step-2.png)

Alignment needs to be fixed. Once your alignment is fixed select the text box go to format under send backward select send to back. Whoaaaa!! you can do this with every card available in Power BI. But this can clutter your page if you are showing 5-6 cards like this, and many separate visuals on one page can also slow it down.

With the new card, you don't need to worry as much about load time and alignment. Let's build the same visual with a new card visual. You can find the new card in your visual pane.

![Visualizations pane with the new Card visual highlighted in the Build visual options](/assets/images/new-kpi-card-visual-power-bi/step-3.png)

Just drag and drop the measures one by one. First thing you do not need to worry about changing the alignment of every card one by one. You can format a particular card or you can format all the cards in the same way. As a BI developer, it's a great relief to get the functionality to format a specific card differently.

## Formatting options

Let's review some of the formatting options the new card offers. You can play around with the shapes I personally like the Snipped Tab where you can adjust the top and bottom separately. Another good aspect is in the new card you can assign a value when the call-out value is blank which wasn't the case earlier. In older cards, we used to add 0 to the measure. 

The most talked about the feature it offers is adding images to your card. Yes, you heard it right new card visuals provide an option to add an image via image URL or from images in your system. I have downloaded a few images.

![Format visual pane with the Image setting turned on, a Technology icon file loaded and the position set to Left](/assets/images/new-kpi-card-visual-power-bi/step-4.png)

You can select the image fit and where you want to place it on your card. You can do the same with image URLs just place the link and it works wonders. The last or should I call it cherry on the cake? Adding accent bars on the card. Yes, it is now possible to add it.

Under formatting you can find accent bars and enable it. You can change the position of the bars I prefer to keep it on top and the color of my bars is black. You can assign different colors to different cards. Can be a good option if you want to show a specific category. 

## Final thoughts

That's all from this week. I personally like the new card visual a lot and use it heavily in my dashboards. 


