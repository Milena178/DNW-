import { Title, Text, Card, Textarea, TextInput, Tabs, Scroller } from "@mantine/core";
import { Button } from "../../components/global/button/Button";
import { useState } from "react";
import { StyledModal } from "../../components/global/styledModal/StyledModal";
import classes from '../../components/global/tabs/tabs.module.css';

export const TestPage = () =>{

    const [opened, setOpened] = useState(false);

    return (
        <>
            <Scroller 
                styles={{
                root: {
                  width: '100%',
                },
                content: {
                  width: '100%',
                },
              }}
            >
              <Tabs defaultValue="ueberblick" classNames={{ tab: classes.tab, list: classes.tabsList }}>
                <Tabs.List>
                    <Tabs.Tab value="ueberblick">
                        Überblick
                    </Tabs.Tab>
                    <Tabs.Tab value="meinCharakter">
                        Mein Charakter
                    </Tabs.Tab>
                    <Tabs.Tab value="npcs">
                        NPCs
                    </Tabs.Tab>
                    <Tabs.Tab value="kreaturen">
                        Kreaturen
                    </Tabs.Tab>
                    <Tabs.Tab value="materialien">
                        Materialien
                    </Tabs.Tab>
                    <Tabs.Tab value="handwerke">
                        Handwerke
                    </Tabs.Tab>
                </Tabs.List>
              </Tabs>
            </Scroller>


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

            <Button variant="filled" onClick={() => setOpened(true)}>Modal öffnen</Button>

            <StyledModal opened={opened} onClose={() => setOpened(false)} title='Ich bin ein Modal'> 
                <Text>Hier könnte dein Modal-Inhalt stehen!</Text>
            </StyledModal>

            <Textarea label="Großes Eingabefeld" description="Hier kannst du etwas eingeben..." placeholder="Gib hier deinen Text ein" />
            <TextInput label="Eingabefeld" description="Hier kannst du etwas eingeben..." placeholder="Gib hier deinen Text ein" />

            {/* TODO: Slider, Input, Caroussel, Divider, Header, NavigationTab, SimpleCard, Tabelle */}
        </>
    );
}