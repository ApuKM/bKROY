"use client";

import React, { useState } from "react";
import { Modal, Button, Input, useOverlayState } from "@heroui/react";
import { toast } from "@heroui/react";
import { updateBuyerProfile } from "@/lib/actions/user";
import { TextField } from "@heroui/react";
import { Label } from "@heroui/react";

export default function EditProfileModal({ profile }) {
  // 1. Initialize the new hook API
  const overlayState = useOverlayState({
    defaultOpen: false,
  });

  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: profile?.name || "",
    phone: profile?.phone || "",
    location: profile?.location || "",
    image: profile?.image || "",
  });

  console.log("formdata", formData)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await updateBuyerProfile(formData);
      toast.success("Profile updated successfully");

      // 2. Programmatically close the modal using the hook's new method
      overlayState.close();
    } catch (error) {
      toast.warning("Failed to update profile");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal>
      {/* 3. Use the hook's open() method for the trigger */}
      <Button
        onPress={overlayState.open}
        className="w-full sm:w-auto bg-white/5 border border-white/10 text-white hover:bg-white/10"
      >
        Edit Profile
      </Button>

      {/* 4. Pass the controlled state explicitly to the Backdrop */}
      <Modal.Backdrop
        isOpen={overlayState.isOpen}
        onOpenChange={overlayState.setOpen}
      >
        <Modal.Container placement="auto">
          <Modal.Dialog className="bg-zinc-950 border border-white/10 text-white sm:max-w-md">
            <Modal.CloseTrigger className="hover:bg-white/10 active:bg-white/20 text-zinc-400" />

            {/* Wrap the internal structure in your form */}
            <Modal.Header className="flex flex-col gap-1 border-b border-white/10 pb-4 pt-6 px-6">
              <Modal.Heading className="text-xl font-bold">
                Edit Profile
              </Modal.Heading>
              <p className="text-xs font-normal text-zinc-400 mt-1">
                Update your contact and location details.
              </p>
            </Modal.Header>

            <Modal.Body className="p-6">
              {/* <Surface variant="default"> */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-4" id="profile-form">
                  <TextField
                    className="w-full"
                    name="name"
                    type="text"
                    variant="secondary"
                  >
                    <Label>Name:</Label>
                    <Input
                      label="Full Name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      variant="bordered"
                    />
                  </TextField>

                  <TextField
                    className="w-full"
                    name="phone"
                    type="text"
                    variant="secondary"
                  >
                    <Label>Phone:</Label>
                    <Input
                      label="Phone Number"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      variant="bordered"
                      placeholder="+880 1XX XXX XXXX"
                    />
                  </TextField>

                  <TextField
                    className="w-full"
                    name="location"
                    type="text"
                    variant="secondary"
                  >
                    <Label>Location:</Label>

                    <Input
                      label="Location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      variant="bordered"
                      placeholder="e.g. Rajshahi, Bangladesh"
                    />
                  </TextField>

                  <TextField
                    className="w-full"
                    name="image"
                    type="text"
                    variant="secondary"
                  >
                    <Label>Image:</Label>
                    <Input
                      label="Profile Image URL"
                      name="image"
                      value={formData.image}
                      onChange={handleChange}
                      variant="bordered"
                      placeholder="https://..."
                    />
                  </TextField>
                  <p className="text-xs text-red-900">
                    Note: Your email address cannot be changed.
                  </p>
                </form>
              {/* </Surface> */}
            </Modal.Body>

            <Modal.Footer className="border-t border-white/10 pt-4 px-6 pb-6">
              <Button
                color="danger"
                variant="light"
                onPress={overlayState.close} // Use close() here too
                disabled={isLoading}
              >
                Cancel
              </Button>
              <Button
                className="bg-[#0A7C6E] text-white hover:bg-[#08685d]"
                type="submit"
                isLoading={isLoading}
                form="profile-form"
              >
                Save Changes
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
