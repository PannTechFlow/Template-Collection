"use client";

import { Link as Scroll } from "react-scroll";

import Header from "./header";
import Box from "@component/Box";
import Card from "@component/Card";
import Icon from "@component/icon/Icon";
import FlexBox from "@component/FlexBox";
import { Button } from "@component/buttons";
import NextImage from "@component/NextImage";
import Container from "@component/Container";
import { H2, H4, Paragraph, Span } from "@component/Typography";

import pageGroup from "../../../public/assets/images/landing/page-group.png";
import thisIsBonik from "../../../public/assets/images/landing/this-bonik.svg";

export default function Section1() {
  return (
    <div>
      <Header />

      <Container id="section-1" mt="4rem" mb="7rem" position="relative">
        <NextImage
          alt="bonik"
          src={pageGroup}
          placeholder="blur"
          blurDataURL={pageGroup.blurDataURL}
        />

        <Card
          bottom="-36px"
          borderRadius={8}
          position="absolute"
          boxShadow="regular"
          left="calc(50% - 95px)">
          <Button variant="text" size="none" p="1.5rem 2.5rem">
            <Span fontWeight="700">Ready For</Span>
            <Icon color="inherit" ml="1rem">
              figma
            </Icon>
          </Button>
        </Card>
      </Container>
    </div>
  );
}
