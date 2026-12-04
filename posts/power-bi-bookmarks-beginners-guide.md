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

## Switch between visuals

Isn't it easy? Let's take it to the next level. I am using the Sample Superstore data. I have created a simple overview of all the KPIs in a matrix with categories and sub-categories. Also, I have created a detailed table where I consider everything. Our use case is to show both the visuals on the same page with an option to switch between both of the visuals. 

How to do this? Once you have created both the visuals place them on top of each other with the exact dimensions. Now create the bookmark where the table is hidden. How to hide a visual? Under view next to bookmark you can choose the selection and a separate pane will open where you can hide and unhide a specific visual. Create the first bookmark I have named it Matrix and under the selection pane hide the table. Similarly, hide the matrix for the other bookmark. 

> **Pro tip:** Bookmarks capture the state of standard visuals reliably. With some custom visuals the state may not be saved or restored as you expect, so always test your bookmarks after you add a custom visual to the page.

Both the bookmarks are now created and we need an option to switch between them. To get that we need a bookmark navigator. It is available in insert under buttons. You can find the page navigator and bookmark navigator. The Bookmark navigator will create tiles out of your bookmark. 

![Matrix of sales, profit and quantity by category with Matrix and Detail Table buttons highlighted at the top](/assets/images/power-bi-bookmarks-beginners-guide/step-2.png)

Smart work!! It is one of the tricks BI developers use.  You can achieve the same with the help of buttons. To learn more tricks associated with bookmarks visit the [blog](/posts/introduction-to-slicer-panel-power-bi/) on the slicer panel. In this case, we only have 2 bookmarks but you can have multiple bookmarks. It is always advised to group your bookmarks because by default the bookmark navigator will always show all the bookmarks you created. To change this grouping of bookmarks help under formatting you need to select the respective group.

![Detail table of order rows with the Detail Table button selected, and the Bookmark settings of the button in the format pane](/assets/images/power-bi-bookmarks-beginners-guide/step-3.png)

## Limitations of bookmarks

When it comes to the disadvantages of bookmarks, the first one is handling them when you have plenty, which can get confusing. The most annoying part is updating the bookmarks when a visual or the page itself changes. Give your bookmarks clear names and group them to keep them manageable.


