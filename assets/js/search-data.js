// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-people",
          title: "People",
          description: "Meet HiACE Lab researchers at Texas Tech University and explore their work in human factors and embodied AI.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "Selected conference papers, journal articles, and preprints from HiACE Lab at Texas Tech University.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Explore HiACE Lab research on driving models, embodied AI, video understanding, and human factors.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-news",
          title: "news",
          description: "news and updates from the HiACE Lab",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "nav-gallery",
          title: "Gallery",
          description: "Photos from HiACE Lab conference presentations, Texas Tech Research Day, and life in the lab.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/gallery/";
          },
        },{id: "post-a-post-with-plotly-js",
        
          title: "a post with plotly.js",
        
        description: "this is what included plotly.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/plotly/";
          
        },
      },{id: "post-a-post-with-image-galleries",
        
          title: "a post with image galleries",
        
        description: "this is what included image galleries could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/photo-gallery/";
          
        },
      },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-a-post-with-tabs",
        
          title: "a post with tabs",
        
        description: "this is what included tabs in a post could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/tabs/";
          
        },
      },{id: "post-a-post-with-typograms",
        
          title: "a post with typograms",
        
        description: "this is what included typograms code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/typograms/";
          
        },
      },{id: "post-a-post-that-can-be-cited",
        
          title: "a post that can be cited",
        
        description: "this is what a post that can be cited looks like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/post-citation/";
          
        },
      },{id: "post-a-post-with-pseudo-code",
        
          title: "a post with pseudo code",
        
        description: "this is what included pseudo code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/pseudocode/";
          
        },
      },{id: "post-a-post-with-code-diff",
        
          title: "a post with code diff",
        
        description: "this is how you can display code diffs",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/code-diff/";
          
        },
      },{id: "post-a-post-with-advanced-image-components",
        
          title: "a post with advanced image components",
        
        description: "this is what advanced image components could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/advanced-images/";
          
        },
      },{id: "post-a-post-with-vega-lite",
        
          title: "a post with vega lite",
        
        description: "this is what included vega lite code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/vega-lite/";
          
        },
      },{id: "post-a-post-with-geojson",
        
          title: "a post with geojson",
        
        description: "this is what included geojson code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/geojson-map/";
          
        },
      },{id: "post-a-post-with-echarts",
        
          title: "a post with echarts",
        
        description: "this is what included echarts code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/echarts/";
          
        },
      },{id: "post-a-post-with-chart-js",
        
          title: "a post with chart.js",
        
        description: "this is what included chart.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/chartjs/";
          
        },
      },{id: "post-a-post-with-tikzjax",
        
          title: "a post with TikZJax",
        
        description: "this is what included TikZ code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tikzjax/";
          
        },
      },{id: "post-a-post-with-bibliography",
        
          title: "a post with bibliography",
        
        description: "an example of a blog post with bibliography",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/post-bibliography/";
          
        },
      },{id: "post-a-post-with-jupyter-notebook",
        
          title: "a post with jupyter notebook",
        
        description: "an example of a blog post with jupyter notebook",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/jupyter-notebook/";
          
        },
      },{id: "post-a-post-with-custom-blockquotes",
        
          title: "a post with custom blockquotes",
        
        description: "an example of a blog post with custom blockquotes",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/custom-blockquotes/";
          
        },
      },{id: "post-a-post-with-table-of-contents-on-a-sidebar",
        
          title: "a post with table of contents on a sidebar",
        
        description: "an example of a blog post with table of contents on a sidebar",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/sidebar-table-of-contents/";
          
        },
      },{id: "post-a-post-with-audios",
        
          title: "a post with audios",
        
        description: "this is what included audios could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/audios/";
          
        },
      },{id: "post-a-post-with-videos",
        
          title: "a post with videos",
        
        description: "this is what included videos could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/videos/";
          
        },
      },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
        
          title: "displaying beautiful tables with Bootstrap Tables",
        
        description: "an example of how to use Bootstrap Tables",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tables/";
          
        },
      },{id: "post-a-post-with-table-of-contents",
        
          title: "a post with table of contents",
        
        description: "an example of a blog post with table of contents",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/table-of-contents/";
          
        },
      },{id: "post-a-post-with-giscus-comments",
        
          title: "a post with giscus comments",
        
        description: "an example of a blog post with giscus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/giscus-comments/";
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "post-a-post-with-redirect",
        
          title: "a post with redirect",
        
        description: "you can also redirect to assets like pdf",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/pdf/example_pdf.pdf";
          
        },
      },{id: "post-a-post-with-diagrams",
        
          title: "a post with diagrams",
        
        description: "an example of a blog post with diagrams",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/diagrams/";
          
        },
      },{id: "post-a-distill-style-blog-post",
        
          title: "a distill-style blog post",
        
        description: "an example of a distill-style blog post and main elements",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/distill/";
          
        },
      },{id: "post-a-post-with-twitter",
        
          title: "a post with twitter",
        
        description: "an example of a blog post with twitter",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/twitter/";
          
        },
      },{id: "post-a-post-with-disqus-comments",
        
          title: "a post with disqus comments",
        
        description: "an example of a blog post with disqus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/disqus-comments/";
          
        },
      },{id: "post-a-post-with-math",
        
          title: "a post with math",
        
        description: "an example of a blog post with some math",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/math/";
          
        },
      },{id: "post-a-post-with-code",
        
          title: "a post with code",
        
        description: "an example of a blog post with some code",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/code/";
          
        },
      },{id: "post-a-post-with-images",
        
          title: "a post with images",
        
        description: "this is what included images could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/images/";
          
        },
      },{id: "post-a-post-with-formatting-and-links",
        
          title: "a post with formatting and links",
        
        description: "march &amp; april, looking forward to summer",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/formatting-and-links/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-presentation-kaiser-hamid-presented-at-the-104th-trb-annual-meeting-2025",
          title: '[Presentation] Kaiser Hamid Presented at the 104th TRB Annual Meeting 2025',
          description: "Kaiser presented GLH-based travel behavior research at TRB 2025",
          section: "News",handler: () => {
              window.location.href = "/news/2025-10-12-kaiser-trb-2025-presented/";
            },},{id: "news-presentation-kaiser-hamid-to-present-at-the-69th-hfes-international-annual-meeting",
          title: '[Presentation] Kaiser Hamid to Present at the 69th HFES International Annual Meeting',
          description: "Upcoming HFES 2025 presentation by Kaiser Hamid",
          section: "News",handler: () => {
              window.location.href = "/news/2025-10-12-kaiser-to-present-at-hfes-2025/";
            },},{id: "news-award-peihang-li-named-2025-lifesavers-traffic-safety-scholar",
          title: '[Award] Peihang Li Named 2025 Lifesavers Traffic Safety Scholar',
          description: "Peihang selected as a 2025 Lifesavers Traffic Safety Scholar",
          section: "News",handler: () => {
              window.location.href = "/news/2025-10-12-peihang-lifesavers-scholar/";
            },},{id: "news-award-peihang-li-receives-pptg-student-research-grant",
          title: '[Award] Peihang Li Receives PPTG Student Research Grant',
          description: "Peihang received the HFES PPTG Student Research Grant",
          section: "News",handler: () => {
              window.location.href = "/news/2025-10-12-peihang-pptg-grant/";
            },},{id: "news-publication-peihang-li-to-present-at-the-69th-hfes-international-annual-meeting",
          title: '[Publication] Peihang Li to Present at the 69th HFES International Annual Meeting',
          description: "Upcoming HFES 2025 presentation by Peihang Li",
          section: "News",handler: () => {
              window.location.href = "/news/2025-10-12-peihang-to-present-at-hfes-2025/";
            },},{id: "news-award-kaiser-hamid-receives-hfes-actg-student-research-grant",
          title: '[Award] Kaiser Hamid Receives HFES ACTG Student Research Grant',
          description: "Kaiser received honorable mention for the HFES ACTG Student Research Grant",
          section: "News",handler: () => {
              window.location.href = "/news/2025-10-13-kaiser-hfes-actg-grant/";
            },},{id: "news-spotlight-hiace-lab-presents-and-receives-recognition-at-hfes-2025",
          title: '[Spotlight] HiACE Lab Presents and Receives Recognition at HFES 2025',
          description: "HiACE Lab activities and recognition at the 69th HFES Annual Meeting",
          section: "News",handler: () => {
              window.location.href = "/news/2025-10-27-hiace-lab-at-hfes-2025/";
            },},{id: "news-presentation-kaiser-hamid-presents-at-the-105th-trb-annual-meeting-in-washington-d-c",
          title: '[Presentation] Kaiser Hamid Presents at the 105th TRB Annual Meeting in Washington, D.C....',
          description: "Kaiser presented driver attention research at TRB 2026",
          section: "News",handler: () => {
              window.location.href = "/news/2026-01-15-kaiser-at-105th-trb/";
            },},{id: "news-spotlight-kaiser-amp-peihang-share-their-latest-work-in-engineering-research-day",
          title: '[Spotlight] Kaiser &amp;amp; Peihang Share Their Latest Work in Engineering Research Day',
          description: "HiACE Lab spotlight at Texas Tech Engineering Research Day",
          section: "News",handler: () => {
              window.location.href = "/news/2026-02-10-engineering-research-day/";
            },},{id: "news-publication-icr-drive-accepted-to-cvpr-2026-workshop",
          title: '[Publication] ICR-Drive Accepted to CVPR 2026 Workshop',
          description: "ICR-Drive accepted to CVPR 2026 Workshop on Deployment of Foundation Models for Embodied AI",
          section: "News",handler: () => {
              window.location.href = "/news/2026-03-23-icr-drive-accepted-to-cvpr-2026-workshop/";
            },},{id: "news-publication-two-hiace-lab-papers-accepted-to-hfes-aspire-2026",
          title: '[Publication] Two HiACE Lab Papers Accepted to HFES ASPIRE 2026',
          description: "Two HiACE Lab lecture presentations accepted to HFES ASPIRE 2026",
          section: "News",handler: () => {
              window.location.href = "/news/2026-04-19-hfes-aspire-2026-acceptances/";
            },},{id: "news-publication-fsdam-accepted-at-wacv-2027",
          title: '[Publication] FSDAM Accepted at WACV 2027',
          description: "FSDAM accepted at the IEEE/CVF Winter Conference on Applications of Computer Vision (WACV)",
          section: "News",handler: () => {
              window.location.href = "/news/2026-03-13-fsdam-preprint/";
            },},{id: "news-preprint-core-weakly-supervised-coarse-to-fine-risk-evidence-learning-in-driving-videos",
          title: '[Preprint] CoRE: Weakly Supervised Coarse-to-Fine Risk Evidence Learning in Driving Videos',
          description: "CoRE introduces weakly supervised coarse-to-fine risk evidence learning in driving videos",
          section: "News",handler: () => {
              window.location.href = "/news/2026-08-26-core-preprint/";
            },},{id: "news-preprint-when2talk-when-should-a-proactive-in-car-agent-talk",
          title: '[Preprint] When2Talk: When Should a Proactive In-Car Agent Talk?',
          description: "When2Talk studies when proactive in-car agents should communicate with passengers during autonomous driving",
          section: "News",handler: () => {
              window.location.href = "/news/2026-09-11-when2talk-preprint/";
            },},{id: "news-academic-service-kaiser-hamid-joins-two-wacv-2027-workshop-program-committees",
          title: '[Academic Service] Kaiser Hamid Joins Two WACV 2027 Workshop Program Committees',
          description: "Program Committee appointments at two WACV 2027 workshops.",
          section: "News",handler: () => {
              window.location.href = "/news/2026-11-24-wacv2027-program-committee/";
            },},{id: "news-research-introducing-wamlink-for-autonomous-driving",
          title: '[Research] Introducing WAMLink for Autonomous Driving',
          description: "WAMLink, a recurrent world-action model for end-to-end autonomous driving.",
          section: "News",handler: () => {
              window.location.href = "/news/2026-12-12-wamlink/";
            },},{id: "news-research-introducing-physlimits-for-physical-reasoning-and-planning",
          title: '[Research] Introducing PhysLimits for Physical Reasoning and Planning',
          description: "PhysLimits, a benchmark for evaluating how AI agents adapt their plans when physical control limits change.",
          section: "News",handler: () => {
              window.location.href = "/news/2026-12-29-physlimits/";
            },},{id: "projects-core",
          title: 'CoRE',
          description: "What makes a moment in a driving video feel risky?",
          section: "Projects",handler: () => {
              window.location.href = "/projects/core/";
            },},{id: "projects-fsdam",
          title: 'FSDAM',
          description: "Where do drivers look, and why does their gaze shift?",
          section: "Projects",handler: () => {
              window.location.href = "/projects/fsdam/";
            },},{id: "projects-icr-drive",
          title: 'ICR-Drive',
          description: "Can rewording a direction change how a car drives?",
          section: "Projects",handler: () => {
              window.location.href = "/projects/icrdrive/";
            },},{id: "projects-physlimits",
          title: 'PhysLimits',
          description: "Can an agent adapt its plan when the controls change?",
          section: "Projects",handler: () => {
              window.location.href = "/projects/physlimits/";
            },},{id: "projects-asymmetric-shifts-in-risk-perception",
          title: 'Asymmetric Shifts in Risk Perception',
          description: "Peihang Li and Nade Liang · HFES 2025",
          section: "Projects",handler: () => {
              window.location.href = "/projects/riskperception/";
            },},{id: "projects-wamlink",
          title: 'WAMLink',
          description: "The teal line shows the route WAMLink plans as it predicts traffic.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/wamlink/";
            },},{id: "projects-when2talk",
          title: 'When2Talk',
          description: "When should an in-car assistant speak, wait, or stay silent?",
          section: "Projects",handler: () => {
              window.location.href = "/projects/when2talk/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-science-fundamentals/";
            },},{id: "teachings-introduction-to-machine-learning",
          title: 'Introduction to Machine Learning',
          description: "This course provides an introduction to machine learning concepts, algorithms, and applications. Students will learn about supervised and unsupervised learning, model evaluation, and practical implementations.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-machine-learning/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/example_pdf.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%6F%75@%65%78%61%6D%70%6C%65.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-inspire',
        title: 'Inspire HEP',
        section: 'Socials',
        handler: () => {
          window.open("https://inspirehep.net/authors/1010907", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=qc6CJjYAAAAJ", "_blank");
        },
      },{
        id: 'social-custom_social',
        title: 'Custom_social',
        section: 'Socials',
        handler: () => {
          window.open("https://www.alberteinstein.com/", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
