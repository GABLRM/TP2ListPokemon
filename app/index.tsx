import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Index() {
    // TODO: Stocker la liste des pokémons


    // TODO: Récupérer la liste des pokémons depuis l'API Tyradex


    //TODO: Afficher la liste des pokémons dans une FlatList avec le composant PokemonCard
    return (
        <SafeAreaView style={styles.safeArea}>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
