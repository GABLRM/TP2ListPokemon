export type Pokemon = {
    name: PokemonName;
    sprites: PokemonSprite;
};

type PokemonName = {
    fr: string;
    en: string;
    jp: string;
};

type PokemonSprite = {
    regular: string;
    shiny: string;
};
