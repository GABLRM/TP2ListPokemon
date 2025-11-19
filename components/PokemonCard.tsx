import { View, StyleSheet, Image, Text } from 'react-native';

type PokemonCardProps = {
    name: string;
    imageUrl: string;
};

export default function PokemonCard({ name, imageUrl }: PokemonCardProps) {
    return (
        <View style={styles.container}>
            <Image source={{ uri: imageUrl }} style={styles.image} />
            <Text style={styles.text}>{name}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
    },
    image: {
        width: 100,
        height: 100,
    },
    text: {
        marginTop: 8,
        fontSize: 16,
        fontWeight: 'bold',
    },
});
