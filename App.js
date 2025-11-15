import React, { useState } from 'react';
import {View,Text,FlatList,TouchableOpacity,StyleSheet,SafeAreaView,Alert,TextInput,Button} from 'react-native';

export default function App() {
  // État pour stocker la liste des noms
  const [noms, setNoms] = useState([
    'Abdeladim',
    'Adnane',
    'Amine',
    'Anass'
  ]);
  
  // État pour le nouveau nom à ajouter
  const [nouveauNom, setNouveauNom] = useState('');

  // Fonction pour ajouter un nom aléatoire
  const ajouterNomAleatoire = () => {
    const nomsAleatoires = ['karim', 'Iman', 'Nada', 'Malak', 'Yassine', 'Miles', 'James', 'Bruce'];
    const nomAleatoire = nomsAleatoires[Math.floor(Math.random() * nomsAleatoires.length)];
    
    setNoms([...noms, nomAleatoire]);
  };

  // Fonction pour ajouter un nom personnalisé
  const ajouterNomPersonnalise = () => {
    if (nouveauNom.trim() === '') {
      Alert.alert('Erreur', 'Veuillez entrer un nom');
      return;
    }
    
    setNoms([...noms, nouveauNom.trim()]);
    setNouveauNom(''); // Réinitialiser le champ de texte
  };

  // Fonction pour supprimer un nom
  const supprimerNom = (index) => {
    const nouveauxNoms = noms.filter((_, i) => i !== index);
    setNoms(nouveauxNoms);
  };

  // Rendu d'un élément de la liste
  const renderItem = ({ item, index }) => (
    <View style={styles.item}>
      <Text style={styles.nom}>{item}</Text>
      <TouchableOpacity 
        style={styles.supprimerBtn}
        onPress={() => supprimerNom(index)}
      >
        <Text style={styles.supprimerText}>x</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titre}>Liste des Noms</Text>
      
      {/* Champ pour ajouter un nom personnalisé */}
      <View style={styles.ajoutContainer}>
        <TextInput
          style={styles.input}
          placeholder="Entrez un nouveau nom"
          value={nouveauNom}
          onChangeText={setNouveauNom}
        />
        <Button
          title="Ajouter"
          onPress={ajouterNomPersonnalise}
          color="#168502ff"
        />
      </View>

      {/* Bouton pour ajouter un nom aléatoire */}
      <TouchableOpacity 
        style={styles.boutonAjouter}
        onPress={ajouterNomAleatoire}
      >
        <Text style={styles.boutonText}>Ajouter un nom aléatoire</Text>
      </TouchableOpacity>

      {/* Liste des noms */}
      <FlatList
        data={noms}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        style={styles.liste}
        showsVerticalScrollIndicator={false}
      />

      {/* Compteur */}
      <Text style={styles.compteur}>Total: {noms.length} noms</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  titre: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  ajoutContainer: {
    flexDirection: 'row',
    marginBottom: 15,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    height: 40,
    borderColor: '#168502ff',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginRight: 10,
    backgroundColor: 'white',
  },
  boutonAjouter: {
    backgroundColor: '#168502ff',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  boutonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  liste: {
    flex: 1,
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  nom: {
    fontSize: 16,
    color: '#333',
  },
  supprimerBtn: {
    backgroundColor: '#ffffffff',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  supprimerText: {
    color: 'red',
    fontSize: 18,
    fontWeight: 'bold',
  },
  compteur: {
    textAlign: 'center',
    marginTop: 10,
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
});