import { Title, Text, Card } from "@mantine/core";
import { Button } from "../../components/global/button/Button";

export const TestPage = () =>{
    return (
        <>
        <Title>TESTSEITE</Title>
        <Text>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
        </Text>

        <Card>
            <Text>This is a card component from Mantine.</Text>
        </Card>

        <Button variant="outline">Outline-Button</Button>
        <Button variant="filled">Filled-Button</Button>

        </>
    );
}