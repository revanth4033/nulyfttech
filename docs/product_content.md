nuLyft Work
Selected Work | Content Master v2.1
Platform: work.nulyfttech.com
Company: nuLyft Technologies Private Limited
Purpose: Present client projects nuLyft has designed and engineered, showing how product thinking, engineering and practical AI were applied to real operational challenges.
Runtime source: src/data/products.ts. Keep this document and that file aligned; the page copy below is what the site renders.

POSITIONING
Cortex, Fleet Management and NxtDealer are client projects: platforms nuLyft designed and engineered for client businesses. They are presented as delivered work, not as nuLyft's own commercial products.
* No client names, logos, testimonials or confidential details.
* No customer metrics, performance claims or outcomes that are not supported by evidence.
* No demo offers. Each project's primary button opens the existing enquiry form.
AI & Workflow Automation is an upcoming offering of nuLyft's own. Its Coming Soon page is unchanged by this revision (see section 04).

SELECTED WORK INTRODUCTION
Shown at the top of the project selector (desktop rail; above the content on tablet and phone).
Heading: Selected Work
Description: We work with businesses to design and engineer digital platforms that solve real operational challenges. From AI-enabled recruitment systems to connected fleet operations and intelligent dealer platforms, our work brings together product thinking, engineering, and practical AI.
Selector note: Client names and confidential details are withheld. AI & Workflow Automation is an upcoming offering of our own.

01. CORTEX
Category: AI recruitment platform
Visual emphasis: real platform screens (sample data) and a diagram of the custom AI Skills capability.
Hero content
Cortex
Bringing intelligence and structure to the recruitment process.
For a staffing business managing recruitment requirements across multiple client organisations, we designed and developed an AI-enabled platform that connects job requirements, candidate discovery, resume evaluation, and candidate deployment in one structured workflow.
The platform brings recruitment operations together while using AI to help recruiters understand candidate profiles, evaluate relevant skills, and make more informed screening decisions.
Primary CTA: Discuss a similar project
Secondary CTA: See the AI capabilities (scrolls to "Beyond standard skill matching")
Platform screen
Ranked candidates for a requirement. Caption: A job requirement's skills, matched against candidate profiles and ranked with AI-assisted scores.
Note: Platform screens, shown with sample data.
The recruitment process needed a connected workflow
Recruitment teams handle several activities simultaneously. They receive job descriptions, understand technical and domain requirements, source candidates, review resumes, evaluate qualifications, coordinate interviews, and manage candidate deployment.
When these activities are disconnected, maintaining context across requirements and candidate profiles becomes difficult.
We approached this by bringing the recruitment lifecycle into a unified platform, with AI supporting the stages where understanding and evaluating candidate information matters most.
One requirement. A clearer candidate evaluation process.
The platform converts incoming job requirements into structured information that recruiters can use throughout the recruitment process.
01. Understand job requirements: Analyse job descriptions and extract relevant skills and qualifications.
02. Organise candidate information: Parse resumes and structure candidate profile details.
03. Build candidate context: Generate profile summaries to make relevant experience and expertise easier to review.
04. Evaluate candidate fit: Use AI-assisted candidate scoring against the requirements.
05. Manage recruitment operations: Connect candidate screening, evaluation, interviews, and deployment within the platform.
Screen: a requirement's hiring pipeline, with a role-fit check for every candidate. (v2.1: the separate candidate-profiles screen is no longer shown here; the asset itself is kept unchanged in the repository.)
Beyond standard skill matching
Giving recruiters control over what the AI looks for.
Different recruitment requirements demand different kinds of expertise. A standard skill list may not always capture specialised application knowledge, technical tools, or domain-specific experience.
We implemented a custom AI Skills capability that allows recruiters to define additional skills based on the expertise they need to identify.
Diagram (CSS, illustrative, using the sample requirement shown above):
Job requirement (skills extracted from the job description): Python, Django, AWS, Docker, Kubernetes
+ Custom AI Skills (defined by the recruiter): Specialised application knowledge, Technical tools, Domain-specific experience
→ AI-assisted evaluation: Candidate profiles assessed against both sets of criteria
These skills can be used alongside job requirements to help evaluate candidate profiles against more specific criteria.
This gives recruitment teams greater flexibility in how candidate expertise is assessed, rather than relying only on predefined skill categories.
From job description to deployment
Job requirement → Skill extraction* → Candidate discovery → Resume analysis* → AI-assisted evaluation* → Recruiter review → Candidate deployment
(* AI-assisted steps)
Each stage contributes to a more structured recruitment process, with candidate information and evaluation context available within the same platform.
What this enables
Recruiters get a unified view of job requirements and candidate information, with AI-assisted tools supporting resume analysis, skill matching, and evaluation.
The result is a platform built around the actual recruitment workflow, giving teams a more organised way to manage candidate discovery and hiring operations.
Closing
Building a smarter recruitment platform?
We design and engineer recruitment solutions that connect complex hiring workflows with practical AI capabilities.
CTA: Discuss a similar project
SEO title: Cortex | AI Recruitment Platform | nuLyft

02. FLEET MANAGEMENT
Category: Fleet management & telematics
Status: In validation
Visual emphasis: four genuine screens captured from the platform's prototype (sample data), with the connected-system diagram kept for the hardware relationship a screen cannot show.
Story order: connected vehicles → telematics devices → incoming vehicle data → fleet monitoring → event review.
Prototype screens (captured 1600 × 1000 at 1.5×, application only, read-only session; stored in src/assets/images/fleet/):
* fleet-monitoring.webp, the lead screen under the hero. Caption: Connected vehicles grouped by fleet, each with its latest speed and ignition state. The selected vehicle shows its location, coordinates, device readings and power.
  Note under it: Screens from the platform's prototype, shown with sample data. The map is a schematic basemap in this build.
* fleet-devices.webp, under "Connecting vehicles, devices, and operations". Caption: Every vehicle beside its telematics device (IMEI), with the last position, heading, speed, status and connection that device reported.
* fleet-packets.webp, under "From device signals to fleet visibility". Caption: One vehicle's day: trips, stops and events on a timeline, beside the raw packets its device sent. Trips, reports and events are calculated from these.
* fleet-alerts.webp, under the packets screen. Caption: Events reported by connected vehicles: towing, overspeed, low battery, going offline and entering a zone, with the one that needs attention first.
Map: the prototype labels its map "Schematic basemap — map SDK not wired yet". Never describe it as a live or real map.
Sample data: vehicle names ("Ravi — Creta"), registrations, IMEIs and places in the screens are the prototype's demonstration data. The SIM number and VIN values are not visible in any capture.
Hero content
Fleet Management
Turning connected vehicle data into operational visibility.
For a fleet and vehicle operations business, we designed and developed a fleet management platform that brings GPS and telematics data into one central interface.
By integrating with connected vehicle devices, the platform enables operators to monitor vehicle locations, review operational status, and track events using the information reported by their installed hardware.
Primary CTA: Discuss a similar project
Secondary CTA: See how it connects (scrolls to "Connecting vehicles, devices, and operations")
A vehicle is more than a location on a map
Fleet operators need to understand what is happening across their vehicles, not simply where each vehicle is located.
Location, ignition status, speed, GPS coordinates, and device-supported events all contribute to understanding vehicle activity.
We built the platform around this information, connecting telematics data with a central interface where fleet administrators can monitor their vehicles and review incoming events.
Connecting vehicles, devices, and operations
The solution brings together the vehicle, its installed telematics device, incoming data, and the fleet monitoring interface.
Vehicle connectivity: Vehicles are equipped with GPS and telematics hardware that reports supported information to the platform.
Telematics integration (Teltonika supported): The platform integrates with supported devices, including Teltonika hardware, to receive vehicle-related data.
Centralised monitoring: Incoming information is organised into a fleet interface, giving operators visibility into connected vehicles and their reported status.
From device signals to fleet visibility
The platform brings several types of vehicle information into one place.
Live vehicle location: View the location of connected vehicles.
Ignition status: Monitor the ignition information reported by the device.
Speed monitoring: Review vehicle speed data.
GPS coordinates: Access latitude and longitude information.
Event monitoring: Allow administrators to configure events and view the events reported by connected vehicles.
Note: The available information depends on the capabilities and configuration of each connected telematics device.
Designed around real device data
A fleet monitoring platform is only as useful as the information it receives from connected hardware.
Our implementation focuses on connecting device data with the application interface, so the information displayed reflects what the installed telematics devices actually support.
This creates a foundation for fleet operators to monitor connected vehicles through a centralised digital platform.
From connected vehicles to informed operations
Vehicle → Telematics device → Incoming GPS & vehicle data → Fleet management platform → Vehicle monitoring & event review
Current development status (In validation)
The platform has been designed and developed, with device integration and telemetry behaviour undergoing validation.
Closing
Building a connected fleet management solution?
We help businesses turn device connectivity and operational data into practical digital platforms.
CTA: Discuss a similar project
SEO title: Fleet Management | Fleet & Telematics Platform | nuLyft

03. NXTDEALER
Category: AI-powered dealer commerce
Visual emphasis: two AI stories (promotional content from vehicle photos; inventory recommendations between dealers), with the inventory and marketplace screens. The recommendation is a diagram: there is no recommendation screen, and no AI output is shown.
Hero content
NxtDealer
Connecting vehicle inventory with smarter dealer opportunities.
For a two-wheeler dealer business, we designed and developed a digital platform that brings inventory management, AI-powered promotional content, and dealer-to-dealer discovery into one connected experience.
The platform helps dealers manage their vehicle stock, promote available inventory, discover potential sourcing opportunities, and connect directly with other dealers.
Primary CTA: Discuss a similar project
Secondary CTA: See the AI capabilities (scrolls to "Turning vehicle photos into promotional content")
Dealer operations need more than inventory management
Managing a vehicle inventory is only one part of running a dealership.
Dealers also need to present their available stock, create promotional content, identify vehicles that customers are looking for, and find other dealers who may have the inventory they need.
We developed NxtDealer to connect these activities, making inventory more visible and dealer-to-dealer discovery part of the same digital experience.
Making every vehicle easier to manage and promote
A structured inventory experience
Dealers can add and manage vehicle records with details such as:
* Brand, model, and variant
* Kilometres and ownership information
* Vehicle photographs
* Inventory availability
The platform provides a structured way to maintain vehicle information and make available stock discoverable.
Screens: vehicle stock, with marketplace visibility for each vehicle; adding a vehicle, one detail at a time.
Turning vehicle photos into promotional content
AI-powered content creation for dealers.
Creating promotional material for every available vehicle can take time and effort.
We integrated AI-assisted content generation that allows dealers to create promotional posts and reels directly from vehicle photographs.
The workflow includes:
1. Select a vehicle from the inventory.
2. Choose whether to create a post or reel.
3. Select a visual template.
4. Customise available music and voice options.
5. Generate and preview the content.
6. Refine and share the final promotion.
This makes promotional content creation part of the dealer's inventory workflow.
Screens: choosing a template for the selected vehicle; the generated reel, previewed with the vehicle's details.
Connecting dealer inventory with market opportunities
AI-assisted inventory recommendations.
A dealer may have strong demand for a particular vehicle model but limited stock. Somewhere else in the dealer network, another dealer may have that vehicle available.
We developed an AI-assisted recommendation capability that considers dealer sales activity and available inventory to identify potential sourcing opportunities.
Diagram (CSS):
Dealer A: Sales activity: Strong demand for a model. Available stock: Limited.
Dealer B: Available stock: The same model, available.
AI recommendation → A possible match, and a recommended connection between the two dealers.
For example, when one dealer shows demand for a particular model while another has available stock, the platform can identify a possible match and recommend a connection between the two.
Instead of treating every dealership as an isolated inventory source, the platform helps surface opportunities across the dealer network.
From inventory to a dealer connection
Add vehicle inventory → Create AI promotional content* → Discover dealer inventory → Receive potential AI recommendations* → Connect directly with dealers
(* AI-assisted steps)
The marketplace also enables dealers to discover relevant vehicles and contact other dealers through WhatsApp or phone.
Screen: the dealer marketplace, with WhatsApp and contact on every listing.
Bringing dealer operations into one experience
NxtDealer combines inventory management, promotional content creation, and dealer discovery within a single platform.
It connects the operational side of managing stock with the promotional and sourcing activities that help dealers work across a wider network.
Closing
Building a digital platform for your dealer network?
We design and engineer business platforms that connect inventory, intelligent automation, and digital commerce workflows.
CTA: Discuss a similar project
SEO title: NxtDealer | AI-Powered Dealer Commerce Platform | nuLyft

04. AI & WORKFLOW AUTOMATION (COMING SOON)
Unchanged in this revision. An upcoming offering of nuLyft's own, not a client project. Recorded here as the page currently reads; edit it only when the offering's details are finalised.
Category: AI integration · AI agents · RPA automation
Status: Coming soon
AI that fits the way your business works.
We help businesses bring AI into their existing applications and workflows, build intelligent AI agents, and automate repetitive processes using RPA solutions.
Our focus is on making existing products, business operations, and everyday workflows smarter through practical AI integration and automation.
Areas of focus: Custom AI integration; AI agents; RPA automation.
Something intelligent is in the works.
Primary CTA: Talk to our team

SHARED CLOSING
Shown under the three client projects; not under the Coming Soon page.
Have a business challenge worth solving?
Whether you are building a new digital product, modernising an existing platform, or exploring practical AI integration, we work with businesses to turn complex requirements into useful digital solutions.
CTA: Start a conversation (opens the contact form)

CONTENT PRINCIPLES
* Each project tells its own story. There is no fixed case-study template; the structure follows what the project is about and what genuine material exists for it.
* No eyebrow labels above headings (no "Selected work", "The challenge", "The solution", "Our approach", "The outcome"). The project category and development status stay as metadata.
* Headings, labels and buttons are in sentence case; proper names and acronyms keep their capitals. The brand is always "nuLyft".
* Genuine assets only: real interface screens, shown with sample data. Where no asset exists, use a diagram built in CSS or from the icon set. No mock-ups, stock imagery, invented statistics, fabricated results or AI outputs.
* No "Product showcase", "our product", "Demo available" or "Request a demo" wording.
* Every feature claim must be checked against the delivered platform before publication.

Project positioning summary
Project    Emphasis
Cortex    Recruitment lifecycle in one platform, with AI candidate intelligence and recruiter-defined AI Skills.
Fleet Management    Vehicle → telematics device → data → platform, with Teltonika-supported integration. In validation.
NxtDealer    Two AI stories: promotional content from vehicle photos, and inventory recommendations between dealers.

DESIGN PRINCIPLES (v2.1)
* Every visual element has a purpose. No decorative gradients, glows, blurred orbs, background lighting or coloured shadows on the three client projects.
* Sections sit on the page ground and size to their content. A white surface marks an AI capability only; screens carry a hairline frame and a soft neutral shadow.
* Brand purple marks hierarchy, interaction or status, never decoration. Text in purple uses the deeper #6624fa where it must meet AA contrast.
* Prefer editorial layouts (two-column text and interface, numbered lists, full-width screens, simple diagrams) to a card around every item.
* The AI & Workflow Automation Coming Soon panel is intentionally unchanged, including its own gradients.

Content status: v2.1, aligned with src/data/products.ts. Ready for review by the project owner.
Cortex screens: these are the project's Figma interface designs, populated with dummy demonstration data (the company and candidate names in them are sample data, not client or candidate records). They are used exactly as designed: do not anonymise, edit or replace them.
