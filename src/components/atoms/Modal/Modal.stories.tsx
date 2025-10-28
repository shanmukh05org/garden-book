import { useState } from "react";
import { Meta, StoryObj } from "@storybook/react";
import { Modal } from "./Modal";
import { Button } from "../Button/Button";
import { Typography } from "../Typography/Typography";
import { CloseIcon } from "../Icons";

const meta: Meta<typeof Modal> = {
  title: "Atoms/Modal",
  component: Modal,
  tags: ["docsPage"],
  argTypes: {
    open: {
      control: { type: "boolean" },
    },
  },
  parameters: {
    backgrounds: {
      default: "green",
      values: [{ name: "green", value: "#c3ece2" }],
    },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

const ExampleContent = () => {
  return (
    <div className="gf-rounded-lg gf-max-w-lg gf-mx-auto">
      <div className="gf-flex gf-justify-between gf-items-center gf-mb-4">
        <Typography size="h4" weight="bold">
          Referrals
        </Typography>
        <CloseIcon />
      </div>
      <Typography size="h3" weight="medium">
        Enter your referral code to get 3% cashback on transaction fees for a
        limited time!
      </Typography>
      <div className="gf-mt-6 gf-p-4 gf-rounded-2xl gf-bg-white/25 gf-items-center gf-shadow-sm">
        <Typography size="h5" weight="bold">
          Your friend's referral code
        </Typography>
        <div className="gf-flex gf-gap-3 gf-mt-4 gf-items-center">
          <input
            id="referral-code"
            className="gf-w-3/4 gf-px-4 gf-py-2.5 gf-rounded-2xl gf-bg-white focus:gf-outline-none"
            placeholder="Enter Code"
          />
          <Button variant="disabled">Submit</Button>
        </div>
      </div>
    </div>
  );
};

const ModalDemo = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <>
      <Button
        variant={"primary"}
        onClick={handleOpenModal}
        className="gf-w-1/12"
      >
        Open
      </Button>
      <Modal open={isModalOpen} onClose={handleCloseModal}>
        <Modal.Children
          opacityLevel={"medium"}
          className="gf-rounded-xl gf-bg-white p-6"
        >
          <ExampleContent />
        </Modal.Children>
      </Modal>
    </>
  );
};

export const Primary: Story = {
  render: () => <ModalDemo />,
};
