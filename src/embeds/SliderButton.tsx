import React, { useState } from "react";
import { FormParams } from "../embed.js";
import { Slider, SliderDirection } from "./Slider.js";
import { Button, ButtonProps } from "../components/Button.js";
import { EventProps, LoadingProps } from "../events.js";

type SliderButtonProps = {
  filloutId: string;
  domain?: string;
  inheritParameters?: boolean;
  parameters?: FormParams;
  sliderDirection?: SliderDirection;
} & EventProps &
  LoadingProps &
  Omit<ButtonProps, "onClick">;

export const SliderButton = ({
  filloutId,
  domain,
  inheritParameters,
  parameters,
  sliderDirection,
  hideLoading,

  onInit,
  onPageChange,
  onSubmit,
  onReady,

  text,
  color,
  size,
  float,
}: SliderButtonProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        text={text}
        color={color}
        size={size}
        float={float}
      />

      <Slider
        filloutId={filloutId}
        domain={domain}
        inheritParameters={inheritParameters}
        parameters={parameters}
        sliderDirection={sliderDirection}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onInit={onInit}
        onPageChange={onPageChange}
        onSubmit={onSubmit}
        onReady={onReady}
        hideLoading={hideLoading}
      />
    </>
  );
};
