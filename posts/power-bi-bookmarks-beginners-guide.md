---
title: "Power BI Bookmarks: Beginner’s Guide"
layout: post.njk
date: 2023-06-16
description: "A beginner-friendly guide to understanding and using bookmarks in Power BI to create dynamic and interactive reports."
tags:
  - posts
  - powerbi
  - best-practices
  - architecture
---



Bookmarks let you record the state of a report page in Power BI. They are quite similar to bookmarks in your internet browser, and they give a lot of flexibility to both the developer and the user. In this post we will cover how to create a bookmark and take it to the next level with a bookmark navigator. It is mainly aimed at Power BI users at the beginner level.

## Create a bookmark

Let's get started with the creation of bookmarks. To do so on the top ribbon you need to select View and under it, you can find bookmarks. It will open a separate pane on the side. Before you create the bookmark make sure all the changes are implemented on the page which you want to see in the bookmark. Once the bookmark is created every change you make on the particular page you need to update the bookmark with the help of the three dots available next to the bookmark. 

![Bookmarks pane with the right-click menu on the Matrix bookmark offering Update, Rename, Delete and Ungroup, and the Data, Display and Current page options](/assets/images/power-bi-bookmarks-beginners-guide/step-1.png)

## What does a bookmark actually remember?

A bookmark does not store your data. It stores the state of the page, which means the things you can see and change as a user. In the bookmark options you will find three groups, and it helps to know what each one does.

- **Data:** the filters, slicer selections, sorting and the drill level of the visuals.
- **Display:** which visuals are shown or hidden, plus things like spotlight and focus mode.
- **Current page:** whether the bookmark takes you to the page where it was created.

There is also an option to apply the bookmark to selected visuals only. By default a bookmark applies to every visual on the page, so if you only want to change one visual, select it first and use that option.

## Switch between visuals

Isn't it easy? Let's take it to the next level. I am using the Sample Superstore data. I have created a simple overview of all the KPIs in a matrix with categories and sub-categories. Also, I have created a detailed table where I consider everything. Our use case is to show both the visuals on the same page with an option to switch between both of the visuals. 

How to do this? Once you have created both the visuals place them on top of each other with the exact dimensions. Now create the bookmark where the table is hidden. How to hide a visual? Under view next to bookmark you can choose the selection and a separate pane will open where you can hide and unhide a specific visual. Create the first bookmark I have named it Matrix and under the selection pane hide the table. Similarly, hide the matrix for the other bookmark. 

> **Pro tip:** Bookmarks capture the state of standard visuals reliably. With some custom visuals the state may not be saved or restored as you expect, so always test your bookmarks after you add a custom visual to the page.

Both the bookmarks are now created and we need an option to switch between them. To get that we need a bookmark navigator. It is available in insert under buttons. You can find the page navigator and bookmark navigator. The Bookmark navigator will create tiles out of your bookmark. 

![Matrix of sales, profit and quantity by category with Matrix and Detail Table buttons highlighted at the top](/assets/images/power-bi-bookmarks-beginners-guide/step-2.png)

Smart work!! It is one of the tricks BI developers use.  You can achieve the same with the help of buttons. To learn more tricks associated with bookmarks visit the [blog](/posts/introduction-to-slicer-panel-power-bi/) on the slicer panel. In this case, we only have 2 bookmarks but you can have multiple bookmarks. It is always advised to group your bookmarks because by default the bookmark navigator will always show all the bookmarks you created. To change this grouping of bookmarks help under formatting you need to select the respective group.

![Detail table of order rows with the Detail Table button selected, and the Bookmark settings of the button in the format pane](/assets/images/power-bi-bookmarks-beginners-guide/step-3.png)

## Keep the user's filters when you switch views

There is one thing that usually confuses beginners. You build the Matrix and Detail Table switch, a user picks a year in a slicer, clicks the Detail Table button, and the slicer goes back to what it was when you created the bookmark. This happens because the bookmark also saved the slicer selection (the Data option).

For a switch like ours, we only want to change which visual is visible. So right click the bookmark and turn off Data. Now the bookmark changes only the display, and the filters of the user stay as they are. This one setting is the difference between a view switch that feels smooth and one that keeps resetting the report.

## Limitations of bookmarks

When it comes to the disadvantages of bookmarks, the first one is handling them when you have plenty, which can get confusing. The most annoying part is updating the bookmarks when a visual or the page itself changes. Give your bookmarks clear names and group them to keep them manageable.

## Related reading

- [How to Copy Bookmarks from One Power BI Report to Another](/posts/copy-bookmarks-between-power-bi-reports/)
