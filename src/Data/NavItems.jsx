import {
    ChevronDownIcon,
    RocketIcon,
    BookIcon,
    MailIcon,
    BuildingIcon,
    DollarSignIcon,
    ClipboardListIcon,
    MessageSquareIcon,
    FileTextIcon,
    CalendarIcon,
    ClockIcon,
    ZapIcon,
    DownloadCloudIcon,
    PlayIcon,
    CheckSquareIcon,
} from "lucide-react";

export const navbarItems = [
    {
        label: "Product",
        icon: <ChevronDownIcon className="w-4 h-4" />,
        groups: [
            {
                title: "Projects",
                items: [
                    {
                        icon: <CheckSquareIcon className="w-5 h-5 text-green-500" />,
                        title: "Tasks",
                        desc: "Create, assign & track work",
                    },
                    {
                        icon: <ClipboardListIcon className="w-5 h-5 text-yellow-500" />,
                        title: "Dashboards",
                        desc: "Custom views & widgets",
                    },
                    {
                        icon: <FileTextIcon className="w-5 h-5 text-purple-500" />,
                        title: "Board view",
                        desc: "Kanban-style workflows",
                    },
                    {
                        icon: <CalendarIcon className="w-5 h-5 text-pink-500" />,
                        title: "Gantt",
                        desc: "Plan timelines visually",
                    },
                ],
            },
            {
                title: "Communication",
                items: [
                    {
                        icon: <MessageSquareIcon className="w-5 h-5 text-orange-500" />,
                        title: "Chat",
                        desc: "Instant team conversations",
                    },
                    {
                        icon: <MailIcon className="w-5 h-5 text-red-500" />,
                        title: "Inbox",
                        desc: "Collect messages & mentions",
                    },
                    {
                        icon: <PlayIcon className="w-5 h-5 text-indigo-500" />,
                        title: "Clips",
                        desc: "Quick screen recordings",
                    },
                ],
            },
            {
                title: "Knowledge",
                items: [
                    {
                        icon: <BookIcon className="w-5 h-5 text-teal-500" />,
                        title: "Docs",
                        desc: "Docs & collaborative notes",
                    },
                    {
                        icon: <FileTextIcon className="w-5 h-5 text-gray-700" />,
                        title: "Wiki",
                        desc: "Organize team knowledge",
                    },
                    {
                        icon: <ZapIcon className="w-5 h-5 text-yellow-600" />,
                        title: "Whiteboards",
                        desc: "Visual collaboration",
                    },
                ],
            },
        ],
    },
    {
        label: "Resources",
        icon: <ChevronDownIcon className="w-4 h-4" />,
        groups: [
            {
                title: "Learn",
                items: [
                    { icon: <BookIcon className="w-5 h-5 text-teal-400" />, title: "University", desc: "Courses & certifications" },
                    { icon: <PlayIcon className="w-5 h-5 text-indigo-400" />, title: "Video tutorials", desc: "Step-by-step guides" },
                    { icon: <CalendarIcon className="w-5 h-5 text-pink-400" />, title: "Webinars", desc: "Live product sessions" },
                ],
            },
            {
                title: "Discover",
                items: [
                    { icon: <FileTextIcon className="w-5 h-5 text-purple-400" />, title: "Blog", desc: "Product updates & tips" },
                    { icon: <MessageSquareIcon className="w-5 h-5 text-orange-400" />, title: "Customer stories", desc: "Real world wins" },
                    { icon: <DownloadCloudIcon className="w-5 h-5 text-green-400" />, title: "Guides", desc: "How-to resources" },
                ],
            },
        ],
    },
    {
        label: "Support",
        icon: <ChevronDownIcon className="w-4 h-4" />,
        groups: [
            {
                title: "Support",
                items: [
                    { icon: <MailIcon className="w-5 h-5 text-red-600" />, title: "24/7 Support", desc: "Always available" },
                    { icon: <ClockIcon className="w-5 h-5 text-yellow-600" />, title: "Premium support", desc: "Priority help" },
                    { icon: <RocketIcon className="w-5 h-5 text-purple-600" />, title: "Professional services", desc: "Expert onboarding" },
                ],
            },
        ],
    },
    {
        label: "Enterprise",
        icon: <ChevronDownIcon className="w-4 h-4" />,
        groups: [
            {
                title: "Enterprise",
                items: [
                    { icon: <BuildingIcon className="w-5 h-5 text-blue-600" />, title: "Enterprise Suite", desc: "Scale with controls" },
                    { icon: <BuildingIcon className="w-5 h-5 text-indigo-600" />, title: "Dedicated Manager", desc: "Personal onboarding" },
                    { icon: <ChevronDownIcon className="w-5 h-5 text-pink-600" />, title: "Security Overview", desc: "Compliance & SSO" },
                ],
            },
        ],
    },
    {
        label: "Pricing",
        icon: <ChevronDownIcon className="w-4 h-4" />,
        groups: [
            {
                title: "Plans",
                items: [
                    { icon: <DollarSignIcon className="w-5 h-5 text-green-500" />, title: "Free", desc: "Basic features" },
                    { icon: <DollarSignIcon className="w-5 h-5 text-yellow-500" />, title: "Pro", desc: "Advanced tools" },
                    { icon: <DollarSignIcon className="w-5 h-5 text-red-500" />, title: "Enterprise", desc: "Custom pricing" },
                ],
            },
        ],
    },
];
