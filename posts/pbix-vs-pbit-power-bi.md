---
title: "PBIX vs PBIT: Understanding the Difference in Power BI"
layout: post.njk
date: 2024-02-16
description: "A clear explanation of the difference between PBIX and PBIT files in Power BI, when to use each format, and how they impact collaboration and deployment."
tags:
  - posts
  - powerbi
  - deployment
  - architecture
  - best-practices
---



As a Power BI user whenever you create a dashboard it saves under a particular extension. Let's imagine if you just started with Power BI then your first priority will be to make dashboards uniform looking. Also, let's suppose if you build a perfect looking dashboard and one of the client requested to make a separate version of it with all the available measures from existing dashboard. How to do it? This article will address all such questions. 

Note- This article is only intended for users who just started their Power BI Journey

In all such cases your go to option will be PBIT file. Is it same as the PBIX file? When you open PBIT file it looks exactly a replica of the original PBIX but you should focus on the file size. PBIX is comparatively bigger in size than PBIT.

![File list showing Rolling average.pbit at 12 KB next to Rolling average.pbix at 471 KB, with the sizes highlighted](/assets/images/pbix-vs-pbit-power-bi/step-1.png)

## What is in a PBIT file?

Let's understand why this difference exist - When we consider PBIT files it contains all the visuals, data model schema (only the schema), all measures and all the query definitions. One thing or you can say the most important thing that segregates the PBIT and PBIX will be the data. This makes the PBIX bigger in size.

Both formats are actually zipped packages. If you copy a PBIX, rename the extension to .zip and open it, you will see the report layout, the model and the data stored in separate parts. A PBIT is built the same way, only the data part is left out. That is the whole reason for the size difference we saw above.

## Create a PBIT file

Enough of the theory. Let's jump in the most interesting part and learn how to create PBIT file out of your PBIX. To do so first make sure you have a PBIX already in place. Once you open the PBIX under the File you will find the export option. You can select export and see various possible options to export your PBIX and one of them will be PBIT.

![Power BI File menu with Export selected and Power BI template highlighted](/assets/images/pbix-vs-pbit-power-bi/step-2.png)

Once you select PBIT it will open up a dialog box where you can define what this template is about for the end user and save it. Do emphasise on the file type when you are saving it. It always look like you created a duplicate version of the PBIX but keep in mind if you make any change in PBIT it won't reflect in the PBIX.

You can share the PBIT file with your client in the classical way, by sending it by email or placing it in a shared location such as OneDrive or SharePoint. The person who receives it opens it in Power BI Desktop, connects it to their own data and creates their own PBIX.

## Open a PBIT file

What if you receive a PBIT file? You need to import it first. To do so open the Power BI desktop and go under files you can select the import option and one of the option will be Power BI template.

![Power BI File menu with Import selected and Power BI template highlighted](/assets/images/pbix-vs-pbit-power-bi/step-3.png)

> **Pro tip:** A PBIT is a snapshot of the PBIX at the moment you export it. If you later change the PBIX (add a measure, change a visual), export a new template, because the old PBIT will not pick up those changes.

## What happens when someone opens a PBIT?

Since the data is not inside the file, Power BI has to load it again. When your client opens the template, Power BI Desktop asks for the values of the parameters, if the report has any, for example a server name or a date range. After that it connects to the sources, asks the user to sign in with their own credentials, and refreshes the data. The report and the measures are already there, so the client only needs to point it to their data.

Two things follow from this. First, the person who opens the template needs access to the data sources, otherwise the refresh will fail. Second, if your queries contain something you would not like to share, like a server name or a file path, it is part of the template, so check it before you send the file.

## Which one should you use?

- **PBIX:** your working file. It has the data, so you can open it and see the results immediately.
- **PBIT:** a file you hand over to someone else, or a clean starting point for a new report with the same model and layout. It is also small, so it is easy to send.

If you work with a team and want to track changes over time, it is also worth looking at the Power BI project format, which saves the report as a folder of text files that work well with Git. We covered the model side of that in the [TMDL introduction](/posts/introduction-to-tmdl-power-bi/).

## Related reading

- [Reference vs Duplicate in Power BI: What’s the Difference?](/posts/reference-vs-duplicate-power-bi/)
- [How to Copy Bookmarks from One Power BI Report to Another](/posts/copy-bookmarks-between-power-bi-reports/)
