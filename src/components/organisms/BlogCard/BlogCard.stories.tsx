import { StoryObj } from "@storybook/react";
import { BlogCard } from "./BlogCard";

const meta = {
  title: "Organisms/BlogCard",
  component: BlogCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

const blogData = [
  {
    category: "Updates",
    date: "7 Aug",
    thumbnail:
      "https://wbtc-garden.ghost.io/content/images/size/w1600/2024/07/monthly_june-1.png",
    title: "the garden monthly: july 2024",
  },
  {
    thumbnail:
      "https://wbtc-garden.ghost.io/content/images/size/w1600/2024/07/monthly_june-1.png",
    category: "Updates",
    date: "5 Jul",
    title: "the garden monthly: june 2024",
  },
  {
    thumbnail:
      "https://wbtc-garden.ghost.io/content/images/size/w1600/2024/07/staking_quarterly3-1.png",
    category: "Staking",
    date: "4 Jul",
    title: "staking quarterly: q2 2024",
  },
  {
    thumbnail:
      "https://wbtc-garden.ghost.io/content/images/2024/06/gardenxdebridge-1.png",
    category: "Partnerships",
    date: "24 Jun",
    title: "garden grows with deBridge",
  },
  {
    thumbnail:
      "https://wbtc-garden.ghost.io/content/images/size/w1600/2024/06/garden_may-1.png",
    category: "Updates",
    date: "5 Jun",
    title: "the garden monthly: may 2024",
  },
  {
    thumbnail:
      "https://wbtc-garden.ghost.io/content/images/size/w1600/2024/05/ambassador2-1.png",
    category: "Announcements",
    date: "23 May",
    title: "thrive: garden ambassador program",
  },
];

export const Default: Story = {
  args: blogData[0],
  render: (args) => (
    <BlogCard 
      className="w-[384px] h-[336px]" 
      thumbnailClassName="gf-w-[384px] gf-h-[216px]" 
      {...args} 
    />
  )
};

export const MultipleBlogCards: Story = {
  args: blogData[0],
  render: () => (
    <div className="gf-grid gf-grid-cols-1 md:gf-grid-cols-2 lg:gf-grid-cols-3 gf-gap-6">
      {blogData.map((blog, index) => (
        <BlogCard key={index} {...blog} />
      ))}
    </div>
  ),
};
