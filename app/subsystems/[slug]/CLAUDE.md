# app/subsystems/[slug]/

The shared template for every subsystem page. It shows the overview, responsibilities, goals, designs, timeline, skills and leads. Pages are statically generated from `content/subsystems/index.ts`. `dynamicParams = false` makes unknown slugs return 404. If you change the template, check that a subsystem with one design and one with no leads still lay out well.
