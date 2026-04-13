import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  useWindowDimensions,
  FlatList
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import store from 'react-native-simple-store';
import { contentData } from '../../constants/content';
import AbominationGenerator from '../../components/AbominationGenerator';

interface AbominationResult {
  name: string;
  description: string;
}

const HomeScreen = () => {
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;
  
  // Estado para el contenido activo
  const [activeSection, setActiveSection] = useState('unoVsTodos');
  
  // Obtener el contenido activo
  const content = contentData[activeSection as keyof typeof contentData] || contentData.welcome;
  
  // Estado para Super Abominations
  const [abominationResults, setAbominationResults] = useState<(AbominationResult | null)[]>([null, null, null]);
  
  // Estado para habilidades usadas
  const [usedAbilities, setUsedAbilities] = useState<string[]>([]);
  
  // Estado para seguimiento de habilidades
  const [trackUsedAbilities, setTrackUsedAbilities] = useState<boolean>(true);
  
  // Cargar estados guardados cuando el componente se monta
  useEffect(() => {
    const loadSavedStates = async () => {
      try {
        // Cargar resultados
        const savedResults = await AsyncStorage.getItem('abomination-results');
        if (savedResults) {
          setAbominationResults(JSON.parse(savedResults));
        }
        
        // Cargar habilidades usadas
        const savedUsedAbilities = await AsyncStorage.getItem('used-abilities');
        if (savedUsedAbilities) {
          setUsedAbilities(JSON.parse(savedUsedAbilities));
        }
        
        // Cargar preferencia de seguimiento
        const savedTrackingPreference = await AsyncStorage.getItem('track-abilities-preference');
        if (savedTrackingPreference !== null) {
          setTrackUsedAbilities(savedTrackingPreference === 'true');
        }
      } catch (e) {
        console.error('Error loading saved states:', e);
      }
    };
    
    loadSavedStates();
  }, []);
  
  // Guardar resultados cuando cambian
  useEffect(() => {
    const saveResults = async () => {
      try {
        await AsyncStorage.setItem('abomination-results', JSON.stringify(abominationResults));
      } catch (e) {
        console.error('Error saving results:', e);
      }
    };
    
    saveResults();
  }, [abominationResults]);
  
  // Guardar habilidades usadas cuando cambian
  useEffect(() => {
    const saveUsedAbilities = async () => {
      try {
        await AsyncStorage.setItem('used-abilities', JSON.stringify(usedAbilities));
      } catch (e) {
        console.error('Error saving used abilities:', e);
      }
    };
    
    saveUsedAbilities();
  }, [usedAbilities]);
  
  // Guardar preferencia de seguimiento cuando cambia
  useEffect(() => {
    const saveTrackingPreference = async () => {
      try {
        await AsyncStorage.setItem('track-abilities-preference', String(trackUsedAbilities));
      } catch (e) {
        console.error('Error saving tracking preference:', e);
      }
    };
    
    saveTrackingPreference();
  }, [trackUsedAbilities]);
  
  // Función para actualizar un resultado de abominación
  const updateAbominationResult = (index: number, result: AbominationResult) => {
    const newResults = [...abominationResults];
    newResults[index] = result;
    setAbominationResults(newResults);
    
    // Si el seguimiento está habilitado, añadir a la lista de habilidades usadas
    if (trackUsedAbilities && result) {
      setUsedAbilities(prev => [...prev, result.name]);
    }
  };
  
  // Función para resetear las habilidades usadas
  const resetUsedAbilities = () => {
    setUsedAbilities([]);
  };
  
  // Función para cambiar la preferencia de seguimiento
  const toggleTrackingPreference = () => {
    setTrackUsedAbilities(!trackUsedAbilities);
  };
  
  // Obtener las habilidades que aún no se han utilizado
  const getUnusedAbilities = () => {
    if (!trackUsedAbilities) return contentData.superAbominations.abilities; 
    
    // Filtrar las habilidades que aún no se han usado
    const unused = contentData.superAbominations.abilities.filter(
      ability => !usedAbilities.includes(ability.name)
    );
    
    // Si hay habilidades actuales con resultado pero no están en la lista de usadas,
    // considerarlas como usadas para que no aparezcan en otros generadores
    abominationResults.forEach(result => {
      if (result && !usedAbilities.includes(result.name)) {
        // Añadir a la lista de habilidades usadas
        setUsedAbilities(prev => [...prev, result.name]);
      }
    });
    
    return unused;
  };

  // Renderizar ítem de texto basado en el formato
  const renderTextItem = (text: string, index: number) => {
    // Título "Acciones"
    if (text === 'Acciones') {
      return (
        <View key={index} style={styles.actionsTitleContainer}>
          <Text style={styles.actionsTitle}>Acciones</Text>
          <View style={styles.actionsDivider} />
        </View>
      );
    }
    
    // Puntos con "●" para jugadores
    if (text.startsWith('●') && text.includes('jugadores de héroes')) {
      return (
        <View key={index} style={styles.playerInfoItem}>
          <Text style={styles.bulletPoint}>●</Text>
          <Text style={styles.playerInfoText}>{text.slice(1).trim()}</Text>
        </View>
      );
    }
    
    // Acciones con "●" y el formato "X Acción - Nombre: Descripción"
    if (text.startsWith('●') && text.indexOf('-') > 0 && text.indexOf(':') > 0) {
      // Extraer el costo de acción
      const actionCost = text.includes('1 Acción') ? 1 : 
                         text.includes('2 Acciones') ? 2 : 
                         text.includes('3 Acciones') ? 3 : 
                         text.includes('4 Acciones') ? 4 : 0;
      
      // Obtener color de fondo basado en el costo
      const bgColor = actionCost === 1 ? '#3d2b1f' : 
                      actionCost === 2 ? '#4a2c40' : 
                      actionCost === 3 ? '#2a3d1a' : 
                      actionCost === 4 ? '#3d1a4a' : 
                      '#1a1a1a';
      
      const borderColor = actionCost === 1 ? '#ff8c00' : 
                          actionCost === 2 ? '#9d00ff' : 
                          actionCost === 3 ? '#32cd32' : 
                          actionCost === 4 ? '#ff00ff' : 
                          '#444';
      
      const textColor = '#ffffff';
      
      return (
        <View key={index} style={[styles.actionItem, { backgroundColor: bgColor, borderColor }]}>
          <Text style={styles.actionCost}>
            {text.slice(0, text.indexOf('-')).trim()}
          </Text>
          <Text style={styles.actionName}>
            {text.slice(text.indexOf('-') + 1, text.indexOf(':')).trim()}:
          </Text>
          <Text style={[styles.actionDescription, { color: textColor }]}>
            {text.slice(text.indexOf(':') + 1).trim()}
          </Text>
        </View>
      );
    }
    
    // Sub-puntos con "○"
    if (text.startsWith('○')) {
      return (
        <View key={index} style={styles.subBulletItem}>
          <View style={styles.subBulletPoint}>
            <Text style={styles.subBulletPointText}>○</Text>
          </View>
          <Text style={styles.subBulletText}>{text.slice(1).trim()}</Text>
        </View>
      );
    }
    
    // Texto normal
    return (
      <Text key={index} style={styles.paragraph}>
        {text}
      </Text>
    );
  };

  // UI para versión móvil
  const renderMobileUI = () => (
    <View style={styles.mobileContainer}>
      {/* Menú superior */}
      <View style={styles.mobileMenu}>
        <TouchableOpacity
          style={[
            styles.mobileMenuButton,
            activeSection === 'unoVsTodos' && styles.activeMobileMenuButton
          ]}
          onPress={() => setActiveSection('unoVsTodos')}
        >
          <Text style={[
            styles.mobileMenuButtonText,
            activeSection === 'unoVsTodos' && styles.activeMobileMenuButtonText
          ]}>
            Uno vs Todos
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[
            styles.mobileMenuButton,
            activeSection === 'superAbominations' && styles.activeMobileMenuButton
          ]}
          onPress={() => setActiveSection('superAbominations')}
        >
          <Text style={[
            styles.mobileMenuButtonText,
            activeSection === 'superAbominations' && styles.activeMobileMenuButtonText
          ]}>
            Super Abominations
          </Text>
        </TouchableOpacity>
      </View>
      
      {/* Contenido */}
      <ScrollView 
        style={styles.mobileContent}
        contentContainerStyle={styles.contentContainer}
      >
        {renderContent()}
      </ScrollView>
    </View>
  );
  
  // UI para versión tablet
  const renderTabletUI = () => (
    <View style={styles.tabletContainer}>
      {/* Sidebar */}
      <View style={styles.tabletSidebar}>
        <Text style={styles.menuTitle}>Menú</Text>
        
        <TouchableOpacity
          style={[
            styles.menuButton,
            activeSection === 'unoVsTodos' && styles.activeMenuButton
          ]}
          onPress={() => setActiveSection('unoVsTodos')}
        >
          <Text style={[
            styles.menuButtonText,
            activeSection === 'unoVsTodos' && styles.activeMenuButtonText
          ]}>
            Uno vs Todos
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[
            styles.menuButton,
            activeSection === 'superAbominations' && styles.activeMenuButton
          ]}
          onPress={() => setActiveSection('superAbominations')}
        >
          <Text style={[
            styles.menuButtonText,
            activeSection === 'superAbominations' && styles.activeMenuButtonText
          ]}>
            Super Abominations
          </Text>
        </TouchableOpacity>
      </View>
      
      {/* Contenido */}
      <ScrollView 
        style={styles.tabletContent}
        contentContainerStyle={styles.contentContainer}
      >
        {renderContent()}
      </ScrollView>
    </View>
  );
  
  // Renderizar contenido según la sección activa
  const renderContent = () => (
    <View>
      <Text style={styles.contentTitle}>{content.title}</Text>
      
      {/* Contenido de Uno vs Todos */}
      {activeSection === 'unoVsTodos' && (
        <View>
          {Array.isArray(content.text) && 
            content.text.map((text, index) => renderTextItem(text, index))
          }
        </View>
      )}
      
      {/* Contenido de Super Abominations */}
      {activeSection === 'superAbominations' && (
        <View>
          {Array.isArray(content.text) && content.text.map((text, i) => (
            <Text 
              key={i} 
              style={[
                styles.paragraph,
                i === 1 && styles.italicParagraph
              ]}
            >
              {text}
            </Text>
          ))}
          
          <View style={isTablet ? styles.tabletGeneratorsGrid : styles.mobileGeneratorsGrid}>
            {[0, 1, 2].map((index) => (
              <AbominationGenerator 
                key={index} 
                index={index} 
                result={abominationResults[index]} 
                updateResult={updateAbominationResult}
                unusedAbilities={getUnusedAbilities()}
                trackUsedAbilities={trackUsedAbilities}
                onToggleTracking={toggleTrackingPreference}
                onResetUsed={resetUsedAbilities}
              />
            ))}
          </View>
          
          {/* Lista de referencia de habilidades */}
          <View style={styles.abilitiesListContainer}>
            <TouchableOpacity 
              style={styles.abilitiesListHeader}
              onPress={() => {
                // En una app real, aquí togglearíamos la visibilidad de la lista
              }}
            >
              <Text style={styles.abilitiesListTitle}>
                Lista completa de habilidades de Super Abominaciones
              </Text>
            </TouchableOpacity>
            
            <View style={styles.abilitiesList}>
              {contentData.superAbominations.abilities.map((ability, index) => (
                <View key={index} style={styles.abilityItem}>
                  <View style={styles.abilityHeader}>
                    <Text style={styles.abilityIndex}>{index + 1}.</Text>
                    <Text style={styles.abilityName}>{ability.name}</Text>
                  </View>
                  <Text style={styles.abilityDescription}>{ability.description}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
    <StatusBar barStyle="light-content" backgroundColor="#101814" />
      
      {isTablet ? renderTabletUI() : renderMobileUI()}
      
      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          WoW: Wrath of the Lich King - Asistente © {new Date().getFullYear()} 🎃
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101814',
  },
  mobileContainer: {
    flex: 1,
  },
  tabletContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  mobileMenu: {
    flexDirection: 'row',
    backgroundColor: '#0b120f',
    padding: 8,
  },
  mobileMenuButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    marginHorizontal: 4,
    borderRadius: 6,
    backgroundColor: '#C8102E',
    alignItems: 'center',
  },
  activeMobileMenuButton: {
    backgroundColor: '#0E8A0E',
  },
  mobileMenuButtonText: {
    color: '#F5F5F5',
    fontWeight: 'bold',
    fontSize: 14,
  },
  activeMobileMenuButtonText: {
    color: '#F5F5F5',
  },
  mobileContent: {
    flex: 1,
    backgroundColor: '#111d14',
  },
  tabletSidebar: {
    width: 250,
    backgroundColor: '#0b120f',
    padding: 16,
  },
  tabletContent: {
    flex: 1,
    backgroundColor: '#111d14',
  },
  menuTitle: {
    color: '#F5C518',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#1F2C1E',
  },
  menuButton: {
    backgroundColor: '#C8102E',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 6,
    marginBottom: 8,
  },
  activeMenuButton: {
    backgroundColor: '#0E8A0E',
  },
  menuButtonText: {
    color: '#F5F5F5',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  activeMenuButtonText: {
    color: '#F5F5F5',
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  contentTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F5C518',
    marginBottom: 16,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#1F2C1E',
  },
  paragraph: {
    fontSize: 16,
    color: '#d1d1d1',
    marginBottom: 12,
    lineHeight: 24,
  },
  italicParagraph: {
    fontStyle: 'italic',
    fontSize: 14,
    color: '#a0a0a0',
  },
  playerInfoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  bulletPoint: {
    color: '#C8102E',
    fontWeight: 'bold',
    marginRight: 8,
    fontSize: 16,
  },
  playerInfoText: {
    fontSize: 16,
    color: '#e5e5e5',
    flex: 1,
  },
  actionsTitleContainer: {
    marginTop: 24,
    marginBottom: 16,
  },
  actionsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0E8A0E',
    paddingBottom: 4,
    borderBottomWidth: 2,
    borderBottomColor: '#0E8A0E',
    alignSelf: 'flex-start',
  },
  actionsDivider: {
    height: 4,
    width: '100%',
    backgroundColor: '#1F2C1E',
    marginTop: 4,
    borderRadius: 2,
  },
  actionItem: {
    marginTop: 16,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
  },
  actionCost: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.2)',
    paddingBottom: 4,
  },
  actionName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F5C518',
    marginBottom: 4,
  },
  actionDescription: {
    fontSize: 15,
    paddingLeft: 8,
    lineHeight: 22,
  },
  subBulletItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingLeft: 16,
    marginLeft: 16,
    marginVertical: 8,
    paddingVertical: 12,
    paddingRight: 16,
    backgroundColor: '#16321D',
    borderLeftWidth: 2,
    borderLeftColor: '#F5C518',
    borderTopRightRadius: 6,
    borderBottomRightRadius: 6,
  },
  subBulletPoint: {
    marginRight: 8,
  },
  subBulletPointText: {
    color: '#F5C518',
    fontWeight: 'bold',
    fontSize: 16,
  },
  subBulletText: {
    color: '#d1d1d1',
    flex: 1,
    fontSize: 15,
  },
  tabletGeneratorsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginVertical: 20,
  },
  mobileGeneratorsGrid: {
    marginVertical: 20,
  },
  abilitiesListContainer: {
    backgroundColor: '#101814',
    borderRadius: 8,
    marginTop: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#1F2C1E',
  },
  abilitiesListHeader: {
    padding: 16,
    backgroundColor: '#09180f',
    borderBottomWidth: 1,
    borderBottomColor: '#1F2C1E',
  },
  abilitiesListTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F5C518',
  },
  abilitiesList: {
    padding: 16,
    
  },
  abilityItem: {
    marginBottom: 16,
  },
  abilityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  abilityIndex: {
    fontWeight: 'bold',
    marginRight: 8,
    fontSize: 16,
    color: '#a0a0a0',
  },
  abilityName: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#F5C518',
  },
  abilityDescription: {
    color: '#d1d1d1',
    marginLeft: 24,
    fontSize: 15,
    lineHeight: 22,
  },
  footer: {
    backgroundColor: '#09180f',
    padding: 16,
    alignItems: 'center',
  },
  footerText: {
    color: '#F5C518',
    fontSize: 14,
  },
});

export default HomeScreen;