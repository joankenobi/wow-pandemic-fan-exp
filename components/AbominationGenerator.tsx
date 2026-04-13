import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Modal,
  FlatList,
  ScrollView,
  Alert
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { contentData } from '../constants/content';


interface AbominationResult {
  name: string;
  description: string;
}

interface AbominationGeneratorProps {
  index: number;
  result: AbominationResult | null;
  updateResult: (index: number, result: AbominationResult) => void;
  unusedAbilities?: AbominationResult[];
  trackUsedAbilities?: boolean;
  onToggleTracking?: () => void;
  onResetUsed?: () => void;
}

// Colores temáticos de WoW con nombres para selección
// Basados en clases, facciones y elementos icónicos del juego 
const wowThemeColors = [
  { name: "Muerte (DK)", color: "#C41E3A" },     // Death Knight rojo
  { name: "Demonio (DH)", color: "#A330C9" },    // Demon Hunter morado
  { name: "Druida", color: "#FF7C0A" },          // Druid naranja
  { name: "Cazador", color: "#AAD372" },         // Hunter verde
  { name: "Mago", color: "#3FC7EB" },            // Mage azul claro
  { name: "Monje", color: "#00FF98" },           // Monk verde jade
  { name: "Paladín", color: "#F48CBA" },         // Paladin rosa 
  { name: "Sacerdote", color: "#FFFFFF" },       // Priest blanco
  { name: "Pícaro", color: "#FFF468" },          // Rogue amarillo
  { name: "Chamán", color: "#0070DD" },          // Shaman azul
  { name: "Brujo", color: "#8788EE" },           // Warlock morado claro
  { name: "Guerrero", color: "#C69B6D" },        // Warrior marrón
  { name: "Alianza", color: "#0078FF" },         // Alliance azul
  { name: "Horda", color: "#B30000" },           // Horde rojo
  { name: "Plaga", color: "#355E3B" },           // Undead verde oscuro
  { name: "Lich King", color: "#6495ED" },        // Lich King azul hielo
  { name: "Rojo Navidad", color: "#C8102E" },
  { name: "Verde Abeto", color: "#0E8A0E" },
  { name: "Oro Festivo", color: "#F5C518" },
  { name: "Blanco Nieve", color: "#F5F5F5" },
  { name: "Bosque Profundo", color: "#16321D" },
  { name: "Bruma Invernal", color: "#B8C7D1" },
];

// Colores predeterminados para cada abominación
const defaultColors = [wowThemeColors[0].color, wowThemeColors[1].color, wowThemeColors[2].color];

const AbominationGenerator = ({
  index,
  result,
  updateResult,
  unusedAbilities,
  trackUsedAbilities = true,
  onToggleTracking,
  onResetUsed
}: AbominationGeneratorProps) => {
  // Estado para el color personalizado
  const [cardColor, setCardColor] = useState(defaultColors[index]);
  
  // Estado para mostrar/ocultar el selector de colores predefinidos
  const [showColorSelector, setShowColorSelector] = useState(false);
  
  // Estado para mostrar mensaje de éxito cuando todas las abominaciones han sido derrotadas
  const [showVictoryMessage, setShowVictoryMessage] = useState(false);

  // Cargar el color guardado cuando el componente se monta
  useEffect(() => {
    const loadSavedColor = async () => {
      try {
        const savedColor = await AsyncStorage.getItem(`abomination-color-${index}`);
        if (savedColor) {
          setCardColor(savedColor);
        }
      } catch (e) {
        console.error('Error loading saved color:', e);
      }
    };
    
    loadSavedColor();
  }, [index]);

  // Guardar el color cuando cambia
  useEffect(() => {
    const saveColor = async () => {
      try {
        await AsyncStorage.setItem(`abomination-color-${index}`, cardColor);
      } catch (e) {
        console.error('Error saving color:', e);
      }
    };
    
    saveColor();
  }, [cardColor, index]);

  // Mostrar mensaje de victoria si no quedan habilidades disponibles
  useEffect(() => {
    if (unusedAbilities && unusedAbilities.length === 0 && trackUsedAbilities) {
      setShowVictoryMessage(true);
    } else if (unusedAbilities && unusedAbilities.length > 0 && showVictoryMessage) {
      setShowVictoryMessage(false);
    }
  }, [unusedAbilities, trackUsedAbilities]);

  // Función para generar una abominación aleatoria
  const generateAbomination = () => {
    // Usar la lista de habilidades no usadas si está habilitado el seguimiento
    // Si no hay disponibles o está deshabilitado el seguimiento, usar todas
    const abilities = unusedAbilities && unusedAbilities.length > 0 && trackUsedAbilities
      ? unusedAbilities
      : contentData.superAbominations.abilities;
    
    // Si no quedan habilidades disponibles y el seguimiento está habilitado
    if (abilities.length === 0 && trackUsedAbilities) {
      setShowVictoryMessage(true);
      return;
    }
    
    // Ocultar mensaje de victoria si estaba visible
    if (showVictoryMessage) {
      setShowVictoryMessage(false);
    }
    
    const randomIndex = Math.floor(Math.random() * abilities.length);
    updateResult(index, abilities[randomIndex]);
  };

  // Cambiar el color y guardar en AsyncStorage
  const handleColorChange = (newColor: string) => {
    setCardColor(newColor);
    setShowColorSelector(false);
  };

  // Función para obtener un color de texto contrastante basado en el fondo
  const getTextColor = () => {
    // Para texto, usamos una versión más oscura o clara dependiendo del color de fondo
    const hex = cardColor.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    
    // Si el color es claro, devolvemos texto oscuro, de lo contrario, texto claro
    return (r * 0.299 + g * 0.587 + b * 0.114) > 150 ? '#333333' : '#ffffff';
  };

  return (
    <View style={[styles.card, { borderColor: cardColor, backgroundColor: `${cardColor}33` }]}>
      <View style={styles.header}>
        <View style={[styles.titleContainer, { backgroundColor: cardColor }]}>
          <Text style={[styles.title, { color: getTextColor() }]}>
            Abominación #{index + 1}
          </Text>
        </View>
        
        <TouchableOpacity 
          style={[styles.colorButton, { backgroundColor: cardColor, borderColor: cardColor }]}
          onPress={() => setShowColorSelector(true)}
        >
          <Text style={[styles.colorButtonText, { color: getTextColor() }]}>🎨</Text>
        </TouchableOpacity>
      </View>
      
      <TouchableOpacity 
        style={[styles.generateButton, { backgroundColor: cardColor }]}
        onPress={generateAbomination}
      >
        <Text style={[styles.generateButtonText, { color: getTextColor() }]}>
          Generar Abominación
        </Text>
      </TouchableOpacity>
      
      <View style={[styles.contentBox, { borderColor: cardColor }]}>
        {showVictoryMessage ? (
          <View style={styles.victoryContainer}>
            <Text style={styles.victoryTitle}>¡VICTORIA!</Text>
            <Text style={styles.victoryText}>
              Todas las abominaciones han sido destruidas
            </Text>
            {onResetUsed && (
              <TouchableOpacity 
                style={styles.resetButton}
                onPress={onResetUsed}
              >
                <Text style={styles.resetButtonText}>Nueva invasión</Text>
              </TouchableOpacity>
            )}
          </View>
        ) : result ? (
          <View style={styles.resultContainer}>
            <Text style={[styles.resultName, { color: cardColor }]}>{result.name}</Text>
            <Text style={styles.resultDescription}>{result.description}</Text>
          </View>
        ) : (
          <Text style={styles.placeholder}>
            Haz clic en "Generar Abominación" para obtener una habilidad aleatoria.
          </Text>
        )}
      </View>
      
      {/* Solo mostrar controles en el primer cuadro */}
      {index === 0 && onToggleTracking && onResetUsed && (
        <View style={styles.controlsContainer}>
          <View style={styles.toggleContainer}>
            <TouchableOpacity 
              style={styles.checkbox}
              onPress={onToggleTracking}
            >
              {trackUsedAbilities && <View style={styles.checkboxInner} />}
            </TouchableOpacity>
            <Text style={styles.toggleLabel}>Evitar repetir habilidades</Text>
          </View>
          
          <TouchableOpacity 
            style={styles.resetListButton}
            onPress={onResetUsed}
          >
            <Text style={styles.resetListButtonText}>Resetear lista</Text>
          </TouchableOpacity>
          
          {trackUsedAbilities && unusedAbilities && (
            <Text style={styles.countText}>
              Habilidades disponibles: {unusedAbilities.length} de {contentData.superAbominations.abilities.length}
            </Text>
          )}
        </View>
      )}
      
      {/* Modal para selector de colores */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showColorSelector}
        onRequestClose={() => setShowColorSelector(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Colores de WoW</Text>
              <TouchableOpacity onPress={() => setShowColorSelector(false)}>
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>
            
            <FlatList
              data={wowThemeColors}
              keyExtractor={(item, i) => i.toString()}
              numColumns={4}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[styles.colorOption, { backgroundColor: item.color }]}
                  onPress={() => handleColorChange(item.color)}
                >
                  <View style={styles.colorSwatch} />
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 2,
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  titleContainer: {
    borderRadius: 4,
    padding: 8,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  colorButton: {
    width: 36,
    height: 36,
    borderRadius: 4,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  colorButtonText: {
    fontSize: 16,
  },
  generateButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 4,
    marginBottom: 12,
    alignItems: 'center',
  },
  generateButtonText: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  contentBox: {
    minHeight: 150,
    padding: 12,
    borderWidth: 2,
    borderRadius: 4,
    backgroundColor: '#F8F4E7',
  },
  victoryContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 150,
  },
  victoryTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#C8102E',
    marginBottom: 8,
  },
  victoryText: {
    color: '#0E8A0E',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 12,
  },
  resetButton: {
    backgroundColor: '#0E8A0E',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 4,
  },
  resetButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  resultContainer: {
    flex: 1,
  },
  resultName: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 8,
  },
  resultDescription: {
    color: '#4B5563',
  },
  placeholder: {
    color: '#9CA3AF',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  controlsContainer: {
    marginTop: 16,
    backgroundColor: '#F8F3E8',
    borderRadius: 4,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E1CF98',
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: '#0E8A0E',
    borderRadius: 4,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxInner: {
    width: 12,
    height: 12,
    backgroundColor: '#C8102E',
    borderRadius: 2,
  },
  toggleLabel: {
    color: '#0E8A0E',
    fontSize: 14,
  },
  resetListButton: {
    backgroundColor: '#F5C518',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#D9A800',
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  resetListButtonText: {
    color: '#670009',
    fontSize: 12,
  },
  countText: {
    color: '#0E8A0E',
    fontSize: 12,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '80%',
    backgroundColor: '#0F2616',
    borderRadius: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#244224',
    marginBottom: 12,
  },
  modalTitle: {
    color: '#F9FAFB',
    fontWeight: 'bold',
    fontSize: 16,
  },
  closeButton: {
    color: '#9CA3AF',
    fontSize: 18,
  },
  colorOption: {
    width: '22%',
    aspectRatio: 1,
    margin: '1.5%',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#F5C518',
    justifyContent: 'center',
    alignItems: 'center',
  },
  colorSwatch: {
    width: '60%',
    height: '60%',
  },
});

export default AbominationGenerator;