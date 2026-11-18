import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, ViewStyle, TouchableOpacity, Image, TextInput, Button, ImageBackground } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Animated } from 'react-native';
import React, { useRef, useEffect, ReactNode, useState, Children } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Picker } from '@react-native-picker/picker';


const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#636B2F',
          },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerShadowVisible: false,

        }}>

        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Homepage' }}
        />
        <Stack.Screen
          name="User Login"
          component={Userlogin}
          options={{ title: 'User login' }}
        />
        <Stack.Screen
          name="MenuItems"
          component={MenuItemsScreen}
          options={{ title: 'Menu Items' }}
        />
        <Stack.Screen
          name="AddDish"
          component={AddDishScreen}
          options={{ title: 'Add New Dish' }}
        />
        <Stack.Screen
          name="DishDetail"
          component={DishDetailScreen}
          options={{ title: 'Dish Details' }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}

//1. Homescreen
function HomeScreen({ navigation }: { navigation: any }) {
  return (

    <View style={styles.ScreenContainer}>
      <Image
        source={require('./Images/chef3.png')}
        style={styles.fullBackgroundImage} />

      <View >
        <SafeAreaView style={styles.container}>
          <ScrollView>
            <FadeInView>
              <Text style={styles.WelcomeHeading}>Welcome To chistopher's Kitchen</Text>
              <Text style={styles.description}>Start to add your dish Items and manage your curlinary creations effortlessly.</Text>

              <TouchableOpacity
                style={styles.primaryButton}
                activeOpacity={0.8}
                onPress={() => navigation.navigate('User Login')}>
                <Text style={styles.primaryButtonText}>Start</Text>
              </TouchableOpacity>


            </FadeInView>
          </ScrollView>
        </SafeAreaView>
      </View>
    </View>
  );
}

//2. User Login
function Userlogin({ navigation, route }: { navigation: any; route: any }) {
  const [Name, setName] = useState('');
  const [Surname, setSurname] = useState('');
  const [PhoneNumber, setPhoneNumber] = useState('');
  const [Error, setError] = useState('');

  return (
    <View style={styles.appContainer}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView>
          <FadeInView>
            <Text style={styles.welcomeSubtitle} >
              Create your profile
            </Text>

            <View style={styles.formCard}>
              <Text style={styles.cardTitle}>
                Personal Details
              </Text>
              <Text style={styles.cardSubtitle}>
                Please enter your information
              </Text>
            </View>
            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>
                First Name: </Text>
              <TextInput style={styles.modernInput}
                placeholder="Enter your first name "
                placeholderTextColor="#94A3B8"
                value={Name}
                onChangeText={newText => setName(newText)}
                autoCapitalize="words"
                returnKeyType="done"
              />
            </View>

            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>
                Surname: </Text>
              <TextInput style={styles.modernInput}
                placeholder="Enter Your Surname"
                placeholderTextColor="#94A3B8"
                value={Surname}
                onChangeText={newText => setSurname(newText)}
                autoCapitalize="words"
                returnKeyType="done"
              />
            </View>

            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>
                Phone Number: </Text>
              <TextInput style={styles.modernInput}
                placeholder="Enter your Phone Number"
                placeholderTextColor="#94A3B8"
                onChangeText={newText => setPhoneNumber(newText)} />
            </View>
            {Error !== '' && (
              <View style={styles.errorBox} >
                <Text style={styles.errorText} >
                  {Error}
                </Text>
              </View>
            )}


            <View style={styles.infoCard}>
              <Text style={styles.infoTitle}>
                Create Your Dish!
              </Text>
              <Text style={styles.infoText}>
                Choose your favourite dish or create it
              </Text>
            </View>
            <TouchableOpacity
              style={styles.primaryButton}
              activeOpacity={0.8}
              onPress={() => {
                if (Name.trim().length > 0 && Surname.trim().length > 0 && PhoneNumber.trim().length > 0) {
                  navigation.navigate('MenuItems', {
                    Namesend: Name.trim(),
                    Surname: Surname.trim(),
                    Student: PhoneNumber.trim(),
                  });
                } else {
                  setError("Please ente both your first name, surname and phone number")
                }
              }}
            >
              <Text style={styles.primaryButtonText}>
                Continue
              </Text>
            </TouchableOpacity>
          </FadeInView>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};
function isEmpty(value: string) {
  return (
    (value == null) ||
    (value.hasOwnProperty('length') && value.length === 0) ||
    (value.constructor === Object && Object.keys(value).length === 0)
  );
}



//3. Menu Items
function MenuItemsScreen({ navigation, route }: { navigation: any; route: any }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('All');
  const [dishes, setDishes] = useState([
    { id: '1', title: 'Pasta Cabonara', course: 'Main', price: 'R120.00', description: 'Creamy pasta with bacon.' },
    { id: '2', title: 'Spring rolls', course: 'Starter', price: 'R95.00', description: 'cheese spring rolls .' },
    { id: '3', title: 'Malva pudding ', course: 'Dessert', price: 'R100.00', description: 'Pudding with hot custard and homemade ice cream.' },
  ]);

  // Effect hook to capture newly added or updated dishes passed back from AddDishScreen
  useEffect(() => {
    if (route.params?.newDish) {
      const incoming = route.params.newDish;
      setDishes((prevDishes) => {
        const existingIndex = prevDishes.findIndex(d => d.id === incoming.id);
        if (existingIndex >= 0) {
          const updated = [...prevDishes];
          updated[existingIndex] = incoming; // Update existinf item
          return updated;
        }
        return [...prevDishes, incoming];// Append new item
      });

      navigation.setParams({ newDish: undefined });
    }
  }, [route.params?.newDish]);

  //Handler function to delete a dish by its unique id
  const deleteDish = (id: string) => {
    setDishes(dishes.filter(dish => dish.id !== id));
  };
  // flitering logic: matches search text and selected course filter category
  const filteredDishes = dishes.filter(dish => {
    const matchesName = dish.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCourse = selectedCourse === 'All' || dish.course === selectedCourse;
    return matchesName && matchesCourse;
  });

  // Statistics Calculations
  const totalItems = dishes.length;
  const totalPriceSum = dishes.reduce((sum, item) => {
    const numericVal = parseFloat(item.price.replace(/[^0-9.]/g, '')) || 0;
    return sum = numericVal;
  }, 0);
  const averagePrice = totalItems > 0 ? (totalPriceSum / totalItems).toFixed(2) : '0.00';
  const starterCount = dishes.filter(d => d.course === 'Starter').length;
  const mainCount = dishes.filter(d => d.course === 'Main').length;
  const dessertCount = dishes.filter(d => d.course === 'Dessert').length;

  //Reset search query and course filters
  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCourse('All');
  };

  return (
    <View style={styles.appContainer}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ paddingBottom: 30 }} showsVerticalScrollIndicator={false}>
          <View style={styles.searchContainer}>

            <TextInput
              style={styles.searchInput}
              placeholder="Seach for your desired dish..."
              placeholderTextColor="#000000"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>Menu Overview & Statistics</Text>
            <View style={styles.statsRow}><Text>Total Dishes:</Text><Text style={styles.statsVal}>{totalItems}</Text></View>
            <View style={styles.statsRow}><Text>Average Price:</Text><Text style={styles.statsVal}>R{averagePrice}</Text></View>
            <View style={styles.statsRow}><Text>Starters / Mains / Desserts:</Text><Text style={styles.statsVal}>{starterCount} / {mainCount} / {dessertCount}</Text></View>
          </View>

          <View style={styles.filterRow}>
            {['All', 'Starter', 'Main', 'Dessert'].map((courseName) => (
              <TouchableOpacity
                key={courseName}
                style={[styles.filterChip, selectedCourse === courseName && styles.filterChipActive]}
                onPress={() => setSelectedCourse(courseName)}>
                <Text style={[styles.filterChipText, selectedCourse === courseName && styles.filterChipTextActive]}>
                  {courseName}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          {(searchQuery !== '' || selectedCourse !== 'All') && (
            <TouchableOpacity
              onPress={handleClearFilters} style={styles.clearFilterButton}>
              <Text style={styles.clearFilterText}>Clear Search & Filters</Text>
            </TouchableOpacity>
          )}

          <Text style={styles.sectionTitle}>Menu Item</Text>

          {filteredDishes.map((dish) => (
            <View key={dish.id} style={styles.inputContainer}>
              <TouchableOpacity
                style={{ flex: 1 }}
                onPress={() => navigation.navigate('DishDetail', { dish })}>
                <Text style={styles.skillText}>{dish.title}-{dish.price}</Text>
              </TouchableOpacity>

              <View style={styles.actionButtonsRow}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('AddDish', { dishToEdit: dish })}
                  style={styles.editIconButton}>
                  <Text style={styles.iconButtonText}>Edit</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => deleteDish(dish.id)}
                  style={styles.deleteButton}>
                  <Text style={styles.deleteButtonText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}

          <TouchableOpacity
            style={styles.fabButton}
            onPress={() => navigation.navigate("AddDish")}>
            <Text style={styles.fabButtonText}>+ Add new dish</Text>
          </TouchableOpacity>
        </ScrollView>

        <View style={styles.bottomNav}>
          <TouchableOpacity
            onPress={() => navigation.navigate('MenuItems')}>
            <Text>Menu</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('Home')}>
            <Text>Home</Text>
          </TouchableOpacity>
        </View>

      </SafeAreaView>
    </View>
  );

}

//4. Add New Dish Screen
function AddDishScreen({ navigation, route }: { navigation: any; route: any }) {
  const dishToEdit = route.params?.dishToEdit;
  const [dishName, setDishName] = useState(dishToEdit ? dishToEdit.title : '');
  const [description, setDescription] = useState(dishToEdit ? dishToEdit.descrition : '');
  const [course, setCourse] = useState(dishToEdit ? dishToEdit.course : 'Startet');
  const [price, setPrice] = useState(dishToEdit ? dishToEdit.price : '');

  const handleSave = () => {
    if (dishName?.trim() === '' || description?.trim() === '' || course?.trim() ==='' || price?.trim() === '') {
      alert('Please Fill in the dish name, description and price');
      return;
    }
    const cleanPrice = String(price).replace(/[^0-9.]/g, '');
    const formattedPrice = `R{cleanPrice}`;

    const savedDish = {
      id: dishToEdit ? dishToEdit.id : Date.now().toString(),
      title: dishName.trim(),
      description: description.trim(),
      course: course.trim(),
      price: formattedPrice
    };
    navigation.navigate('DishDetail', {
      dish: savedDish,
      isNewDish: true
    });
  };


  return (
    <View style={styles.appContainer}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView>
          <Text style={styles.WelcomeText}>
            {dishToEdit ? 'Edit Dish' : 'Add New Dish'}
          </Text>
          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>Dish Name:</Text>
            <TextInput
              style={styles.modernInput}
              placeholder='Enter the name of the dish'
              value={dishName}
              onChangeText={setDishName}
            />

          </View>

          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>Description</Text>
            <TextInput
              style={[styles.modernInput, { height: 80, textAlignVertical: "top" }]}
              placeholder='Describe your dish'
              multiline
              value={description}
              onChangeText={setDescription} />
          </View>

          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>Course:</Text>
            <Picker
              selectedValue={course}
              onValueChange={(itemValue) => setCourse(itemValue)}>
              <Picker.Item label='Main' value='Main' />
              <Picker.Item label='Starter' value='Starter' />
              <Picker.Item label='Dessert' value='Dessert' />
            </Picker>
          </View>

          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>Price:</Text>
            <TextInput
              style={styles.modernInput}
              placeholder='Enter Price (e.g, R15.00)'
              value={price}
              onChangeText={setPrice} />
          </View>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleSave}>
            <Text style={styles.primaryButtonText}>Save Dish</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => navigation.goBack()}>
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

// 5. Dish Detail Screen
function DishDetailScreen({ navigation, route }: { navigation: any; route: any }) {


  const { dish, isNewDish } = route.params || {};
  if (!dish) {
    return (
      <View style={styles.appContainer}>
        <Text style={styles.WelcomeText}>No dish data found</Text>
        <Button title="Back to Menu"
          onPress={() => navigation.navigate('MenuItems')} />
      </View>

    );
  }

  const handleProceedToMenu = () => {
    if (isNewDish) {
      navigation.navigate('MenuItems', { newDish: dish });
    } else {
      navigation.navigate('MenuItems');
    }
  };

  return (
    <View style={styles.appContainer}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 16 }}>
          <Text style={styles.WelcomeText}>Dish Details</Text>
          <View style={styles.greetingCard}>

            <Text style={styles.detailLabel}>Title:</Text>
            <Text style={styles.detailValue}>{dish.title}</Text>

            <Text style={styles.detailLabel}>Description:</Text>
            <Text style={styles.detailValue}>{dish.description}</Text>

            <Text style={styles.detailLabel}>Course:</Text>
            <Text style={styles.detailValue}>{dish.course}</Text>

            <Text style={styles.detailLabel}>Price:</Text>
            <Text style={styles.detailValue}>{dish.price}</Text>
          </View>

          <View style={styles.detailButtonsRow}>
            <TouchableOpacity
              style={styles.deleteButtonLarge}
              onPress={() => navigation.navigate('AddDish', { dishToEdit: dish })}>
              <Text style={styles.primaryButtonText}>Eidt</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.backToDetailsScreen}
              onPress={handleProceedToMenu}>
              <Text style={styles.primaryButtonText}>Proceed to Menu Items</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </SafeAreaView>
    </View>
  );

}



const styles = StyleSheet.create({
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 2,
  },
  statsVal: {
    fontWeight: '600',
    color: '#0F172A',
  },
  // Filter Chips Styles
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 8,
  },
  filterChip: {
    flex: 1,
    paddingVertical: 8,
    marginHorizontal: 3,
    backgroundColor: '#E2E8F0',
    borderRadius: 8,
    alignItems: 'center',
  },
  filterChipActive: {
    backgroundColor: '#636B2F',
  },
  filterChipText: {
    fontSize: 13,
    color: '#334155',
    fontWeight: '600',
  },
  filterChipTextActive: {
    color: '#FFFFFF',
  },
  clearFilterButton: {
    alignItems: 'center',
    paddingVertical: 6,
    marginBottom: 5,
  },
  clearFilterText: {
    color: '#3B82F6',
    fontWeight: '600',
    fontSize: 13,
  },
  ScreenContainer: {
    flex: 1,
    backgroundColor: '#000'
  },
  fullBackgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    resizeMode: 'cover'
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 100,
    margin: 10

  },
  WelcomeHeading: {
    paddingTop: 10,
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 28,
    textAlign: 'center',
    marginBottom: 20
  },
  welcomeSubtitle: {
    marginTop: 4,
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
  },
  infoCard: {
    backgroundColor: '#EFF6FF',
    borderRadius: 16,
    padding: 18,
    marginTop: 18,
  },
  infoTitle: {
    color: '#000000',
    fontWeight: '800',
    fontSize: 16,
  },
  infoText: {
    color: '#475569',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 7,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 5,
    marginBottom: 20,
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 22,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  errorBox: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
  },
  errorText: {
    color: '#DC2626',
    fontSize: 14,
    fontWeight: '600',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20

  },
  appContainer: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16

  },
  WelcomeText: {
    paddingTop: 10,
    color: '#000000',
    fontWeight: 'bold',
    fontSize: 28,
    textAlign: 'center',
    marginBottom: 20

  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 10,
    color: '#1E293B'

  },
 
  description: {
    fontSize: 14,
    textAlign: 'center',
    color: '#ffffff',
    marginBottom: 30,
    paddingHorizontal: 20

  },

  searchContainer: {
    marginVertical: 10,
    width: '100%',
  },

  searchInput: {
    height: 45,
    borderWidth: 2,
    borderColor: '#1bc40f',
    borderRadius: 10,
    paddingHorizontal: 15,
    backgroundColor: '#F8FAFC'

  },

  inputWrapper: {
    marginBottom: 15
  },

  inputLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    marginBottom: 5

  },
  modernInput: {
    height: 48,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor: '#F8FAFC',
    fontSize: 15

  },

  primaryButton: {
    backgroundColor: '#636B2F',
    height: 48,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10

  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700'

  },

  cancelButton: {
    backgroundColor: '#94A3B8',
    height: 48,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30

  },
  cancelButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700'

  },

  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0'

  },

  skillText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B'

  },

  actionButtonsRow: {
    flexDirection: 'row',
    gap: 8

  },
  editIconButton: {
    backgroundColor: '#015bed',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6

  },
  deleteButton: {
    backgroundColor: '#e00707',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6

  },
  deleteButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12

  },
  iconButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12

  },

  fabButton: {
    backgroundColor: '#10b935',
    padding: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginVertical: 10

  },
  fabButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },

  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    backgroundColor: '#FFF'

  },

  greetingCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 20

  },
  detailLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    marginTop: 10

  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
    marginTop: 2

  },

  detailButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15

  },
  deleteButtonLarge: {
    flex: 1,
    backgroundColor: '#d80707',
    height: 45,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8

  },
  backToDetailsScreen: {
    flex: 1,
    height: 45,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    backgroundColor: '#0a8623',
    marginBottom: 30
  },

});


// fade Animation Helper

type FadeInViewProp = {
  children: ReactNode;
  style?: ViewStyle;
};

const FadeInView = ({ children, style }: FadeInViewProp) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 3000,
      useNativeDriver: true
    }
    ).start();
  }, [fadeAnim])

  return (
    <Animated.View
      style={{
        ...style,
        opacity: fadeAnim,
      }}
    >

      {children}

    </Animated.View>


  )


}
