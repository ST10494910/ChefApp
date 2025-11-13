import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Dimensions,
  TextInput,
  ScrollView,
  Alert,
  Switch,
} from 'react-native';

const { width, height } = Dimensions.get('window');

// Define the menu item type
interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: string;
  available: boolean;
  course: string; // New field for course selection
}

// Define navigation types
type RootStackParamList = {
  Home: undefined;
  Screen1: undefined;
  Screen2: undefined;
  Login: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

// Staff credentials
const STAFF_CREDENTIALS = {
  username: 'staff',
  password: 'christoffels2024'
};

// Available courses
const COURSES = [
  'ALL COURSES',
  'APPETIZERS',
  'MAIN COURSES',
  'DESSERTS',
  
];

// Home Screen Component
function HomeScreen({ navigation, route }: any) {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([
    {
      id: '1',
      name: 'Scallops',
      description: 'With sweet cucumber & mango salad',
      price: 'R 168,90',
      category: 'APPETIZERS',
      course: 'APPETIZERS',
      available: true,
    },
    {
      id: '2',
      name: 'Chicken Sesame',
      description: 'Served with noodles and vegtables',
      price: 'R 199,90',
      category: 'MAIN COURSES',
      course: 'MAIN COURSES',
      available: true,
    },
    {
      id: '3',
      name: 'Beef Stew',
      description: 'With Cuban coffee gravy',
      price: 'R 249,50',
      category: 'MAIN COURSES',
      course: 'MAIN COURSES',
      available: true,
    },
    {
      id: '4',
      name: 'Malva pudding',
      description: 'Served with custard',
      price: 'R 63,50',
      category: 'DESSERTS',
      course: 'DESSERTS',
      available: true,
    },
    {
      id: '5',
      name: 'Chocolate Soufflé',
      description: 'Grand Marnier anglaise',
      price: 'R 180',
      category: 'DESSERTS',
      course: 'DESSERTS',
      available: true,
    },
    {
      id: '6',
      name: 'Wood-fired octopus',
      description: 'With potatoes,gremolata and crpisy chorizo',
      price: 'R 219,00',
      category: 'APPETIZERS',
      course: 'APPETIZERS',
      available: true,
    },
    {
      id: '7',
      name: 'Betroot Carpaccio',
      description: 'With mandarin, pecans and vinaigrette',
      price: 'R 90,00',
      category: 'APPETIZERS',
      course: 'APPETIZERS',
      available: true,
    },
  ]);

  const [isStaffAuthenticated, setIsStaffAuthenticated] = useState(false);

  const handleEditMenuPress = () => {
    if (isStaffAuthenticated) {
      navigation.navigate('Screen1', { menuItems, setMenuItems });
    } else {
      navigation.navigate('Login', {
        onLoginSuccess: () => {
          setIsStaffAuthenticated(true);
          navigation.navigate('Screen1', { menuItems, setMenuItems });
        }
      });
    }
  };

  // Calculate total menu items
  const totalMenuItems = menuItems.length;
  const availableMenuItems = menuItems.filter(item => item.available).length;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />

      <View style={styles.backgroundOverlay} />

      <View style={styles.content}>
        <View style={styles.brandContainer}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoIcon}>✦</Text>
          </View>
          <Text style={styles.brandTitle}>CHRISTOFFEL'S</Text>
          <Text style={styles.brandSubtitle}>KITCHEN</Text>
          <View style={styles.divider} />
          <Text style={styles.tagline}>ESTABLISHED 2020</Text>

          {/* Menu Statistics */}
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{totalMenuItems}</Text>
              <Text style={styles.statLabel}>TOTAL ITEMS</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{availableMenuItems}</Text>
              <Text style={styles.statLabel}>AVAILABLE</Text>
            </View>
          </View>

          {/* Staff Status Indicator */}
          {isStaffAuthenticated && (
            <View style={styles.staffBadge}>
              <Text style={styles.staffBadgeText}>STAFF MODE</Text>
            </View>
          )}
        </View>

        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={[styles.actionButton, styles.menuButton]}
            onPress={handleEditMenuPress}
            activeOpacity={0.9}
          >
            <View style={styles.buttonIcon}>✏️</View>
            <Text style={styles.buttonTitle}>
              {isStaffAuthenticated ? 'EDIT MENU' : 'STAFF LOGIN'}
            </Text>
            <Text style={styles.buttonDescription}>
              {isStaffAuthenticated ? 'Manage restaurant menu' : 'Staff access required'}
            </Text>
            <View style={styles.buttonHover} />
          </TouchableOpacity>

          <View style={styles.buttonSpacer} />

          <TouchableOpacity
            style={[styles.actionButton, styles.reservationButton]}
            onPress={() => navigation.navigate('Screen2', { menuItems })}
            activeOpacity={0.9}
          >
            <View style={styles.buttonIcon}>📋</View>
            <Text style={styles.buttonTitle}>VIEW MENU</Text>
            <Text style={styles.buttonDescription}>Browse our offerings</Text>
            <View style={styles.buttonHover} />
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            {isStaffAuthenticated ? 'STAFF MANAGEMENT SYSTEM' : 'FINE DINING EXPERIENCE'}
          </Text>
          <View style={styles.footerDivider} />
          <Text style={styles.footerSubtext}>
            {isStaffAuthenticated
              ? `${availableMenuItems} ITEMS AVAILABLE TO CUSTOMERS`
              : 'AVAILABLE FROM TUESDAY - SUNDAY '
            }
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

// Staff only screen requires username and passwor for access
function LoginScreen({ navigation, route }: any) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
// error message if the inserted details are incorrect or missing
  const handleLogin = () => {
    if (!username || !password) {
      Alert.alert('Error', 'Please enter both username and password');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);

      if (username === STAFF_CREDENTIALS.username && password === STAFF_CREDENTIALS.password) {
        Alert.alert('Success', 'Staff access granted!', [
          {
            text: 'Continue',
            onPress: () => {
              route.params.onLoginSuccess();
            }
          }
        ]);
      } else {
        Alert.alert('Error', 'Invalid staff credentials');
      }
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.screenContainer}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>STAFF LOGIN</Text>
        <View style={styles.headerPlaceholder} />
      </View>

      <View style={styles.loginContent}>
        <View style={styles.loginContainer}>
          <Text style={styles.loginTitle}>Staff Access</Text>
          <Text style={styles.loginSubtitle}>
            Enter staff credentials to edit menu
          </Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>USERNAME</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter staff username"
              placeholderTextColor="#4A6659"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>PASSWORD</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter staff password"
              placeholderTextColor="#4A6659"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
            />
          </View>

          <TouchableOpacity
            style={[styles.loginButton, isLoading && styles.loginButtonDisabled]}
            onPress={handleLogin}
            disabled={isLoading}
          >
            <Text style={styles.loginButtonText}>
              {isLoading ? 'VERIFYING...' : 'LOGIN'}
            </Text>
          </TouchableOpacity>

          <View style={styles.credentialsHint}>
            <Text style={styles.credentialsHintText}>
              Demo Credentials:{'\n'}
              Username: staff{'\n'}
              Password: christoffels2024
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

// Screen 1 - Staff only screen
function Screen1({ navigation, route }: any) {
  const { menuItems, setMenuItems } = route.params;
  const [editableMenu, setEditableMenu] = useState<MenuItem[]>(menuItems);
  const [newItem, setNewItem] = useState({
    name: '',
    description: '',
    price: '',
    category: 'APPETIZERS',
    course: 'APPETIZERS',
  });

  // Calculate statistics
  const totalItems = editableMenu.length;
  const availableItems = editableMenu.filter(item => item.available).length;

  const saveChanges = () => {
    setMenuItems(editableMenu);
    Alert.alert('Success', 'Menu updated successfully!');
    navigation.goBack();
  };

  const addNewItem = () => {
    if (!newItem.name || !newItem.description || !newItem.price) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    const newMenuItem: MenuItem = {
      id: Date.now().toString(),
      name: newItem.name,
      description: newItem.description,
      price: newItem.price,
      category: newItem.category,
      course: newItem.course,
      available: true,
    };

    setEditableMenu([...editableMenu, newMenuItem]);
    setNewItem({
      name: '',
      description: '',
      price: '',
      category: 'APPETIZERS',
      course: 'APPETIZERS',
    });
  };

  const toggleAvailability = (id: string) => {
    const updatedMenu = editableMenu.map(item =>
      item.id === id ? { ...item, available: !item.available } : item
    );
    setEditableMenu(updatedMenu);
  };

  const updateItem = (id: string, field: keyof MenuItem, value: string) => {
    const updatedMenu = editableMenu.map(item =>
      item.id === id ? { ...item, [field]: value } : item
    );
    setEditableMenu(updatedMenu);
  };

  const deleteItem = (id: string) => {
    Alert.alert(
      'Delete Item',
      'Are you sure you want to delete this item?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            const updatedMenu = editableMenu.filter(item => item.id !== id);
            setEditableMenu(updatedMenu);
          }
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.screenContainer}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>STAFF MENU EDITOR</Text>
        <TouchableOpacity onPress={saveChanges}>
          <Text style={styles.saveButton}>SAVE</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.editorContent}>
        {/* Staff Only Banner with Stats */}
        <View style={styles.staffBanner}>
          <Text style={styles.staffBannerText}>🔒 STAFF ACCESS ONLY</Text>
          <View style={styles.editorStats}>
            <Text style={styles.editorStatText}>
              {totalItems} Total Items • {availableItems} Available
            </Text>
          </View>
        </View>

        {/* Add New Item Section */}
        <View style={styles.addSection}>
          <Text style={styles.sectionTitle}>ADD NEW ITEM</Text>
          <TextInput
            style={styles.input}
            placeholder="Item Name"
            placeholderTextColor="#4A6659"
            value={newItem.name}
            onChangeText={(text) => setNewItem({...newItem, name: text})}
          />
          <TextInput
            style={styles.input}
            placeholder="Description"
            placeholderTextColor="#4A6659"
            value={newItem.description}
            onChangeText={(text) => setNewItem({...newItem, description: text})}
          />
          <TextInput
            style={styles.input}
            placeholder="Price (e.g., R 280)"
            placeholderTextColor="#4A6659"
            value={newItem.price}
            onChangeText={(text) => setNewItem({...newItem, price: text})}
          />

          <View style={styles.categoryContainer}>
            <Text style={styles.categoryLabel}>Course:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.courseButtons}>
                {COURSES.map((course) => (
                  <TouchableOpacity
                    key={course}
                    style={[
                      styles.courseButton,
                      newItem.course === course && styles.courseButtonSelected
                    ]}
                    onPress={() => setNewItem({...newItem, course, category: course})}
                  >
                    <Text style={[
                      styles.courseButtonText,
                      newItem.course === course && styles.courseButtonTextSelected
                    ]}>
                      {course}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>

          <TouchableOpacity style={styles.addButton} onPress={addNewItem}>
            <Text style={styles.addButtonText}>ADD ITEM</Text>
          </TouchableOpacity>
        </View>

        {/* Edit Existing Items */}
        <View style={styles.editSection}>
          <Text style={styles.sectionTitle}>
            EDIT EXISTING ITEMS ({editableMenu.length} items)
          </Text>
          {editableMenu.map((item) => (
            <View key={item.id} style={styles.editableItem}>
              <View style={styles.itemHeader}>
                <View>
                  <Text style={styles.itemCourse}>{item.course}</Text>
                  <Text style={styles.itemCategory}>{item.category}</Text>
                </View>
                <TouchableOpacity onPress={() => deleteItem(item.id)}>
                  <Text style={styles.deleteButton}>🗑️</Text>
                </TouchableOpacity>
              </View>

              <TextInput
                style={styles.editableInput}
                value={item.name}
                onChangeText={(text) => updateItem(item.id, 'name', text)}
                placeholderTextColor="#4A6659"
              />
              <TextInput
                style={[styles.editableInput, styles.descriptionInput]}
                value={item.description}
                onChangeText={(text) => updateItem(item.id, 'description', text)}
                placeholderTextColor="#4A6659"
                multiline
              />
              <TextInput
                style={styles.editableInput}
                value={item.price}
                onChangeText={(text) => updateItem(item.id, 'price', text)}
                placeholderTextColor="#4A6659"
              />

              {/* Course Selection for Existing Items */}
              <View style={styles.courseContainer}>
                <Text style={styles.courseLabel}>Course:</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  <View style={styles.courseButtons}>
                    {COURSES.map((course) => (
                      <TouchableOpacity
                        key={course}
                        style={[
                          styles.courseButtonSmall,
                          item.course === course && styles.courseButtonSelected
                        ]}
                        onPress={() => updateItem(item.id, 'course', course)}
                      >
                        <Text style={[
                          styles.courseButtonTextSmall,
                          item.course === course && styles.courseButtonTextSelected
                        ]}>
                          {course}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </ScrollView>
              </View>

              <View style={styles.availabilityContainer}>
                <Text style={styles.availabilityText}>Available to customers:</Text>
                <Switch
                  value={item.available}
                  onValueChange={() => toggleAvailability(item.id)}
                  trackColor={{ false: '#767577', true: '#D4AF37' }}
                  thumbColor={item.available ? '#1A4D2E' : '#f4f3f4'}
                />
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Screen 2 - customer or display screen of menu edited
function Screen2({ navigation, route }: any) {
  const { menuItems } = route.params;
  const [selectedCourse, setSelectedCourse] = useState('ALL COURSES');

  // Filter items based on selected course
  const filteredItems = selectedCourse === 'ALL COURSES'
    ? menuItems.filter(item => item.available)
    : menuItems.filter(item => item.available && item.course === selectedCourse);

  // Calculate statistics
  const totalAvailableItems = menuItems.filter(item => item.available).length;
  const currentCourseCount = filteredItems.length;

  return (
    <SafeAreaView style={styles.screenContainer}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>RESTAURANT MENU</Text>
        <View style={styles.headerPlaceholder} />
      </View>

      <ScrollView style={styles.menuContent}>
        <Text style={styles.menuTitle}>Christoffels Kitchen</Text>
        <Text style={styles.menuSubtitle}>Seasonal Tasting Menu</Text>

        {/* Course Selection */}
        <View style={styles.courseSelection}>
          <Text style={styles.courseSelectionTitle}>SELECT COURSE</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.courseFilterButtons}>
              {COURSES.map((course) => (
                <TouchableOpacity
                  key={course}
                  style={[
                    styles.courseFilterButton,
                    selectedCourse === course && styles.courseFilterButtonSelected
                  ]}
                  onPress={() => setSelectedCourse(course)}
                >
                  <Text style={[
                    styles.courseFilterButtonText,
                    selectedCourse === course && styles.courseFilterButtonTextSelected
                  ]}>
                    {course}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          {/* Course Statistics */}
          <View style={styles.courseStats}>
            <Text style={styles.courseStatsText}>
              Showing {currentCourseCount} of {totalAvailableItems} available items
            </Text>
          </View>
        </View>

        {/* Menu Items by Course */}
        {filteredItems.length > 0 ? (
          <View style={styles.menuSection}>
            <Text style={styles.selectedCourseTitle}>
              {selectedCourse} ({currentCourseCount} items)
            </Text>
            {filteredItems.map((item: MenuItem) => (
              <View key={item.id} style={styles.menuItem}>
                <View style={styles.itemRow}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemPrice}>{item.price}</Text>
                </View>
                <Text style={styles.itemDescription}>{item.description}</Text>
                <Text style={styles.itemCourseBadge}>{item.course}</Text>
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.emptyMenu}>
            <Text style={styles.emptyMenuText}>
              No items available in {selectedCourse.toLowerCase()}
            </Text>
            <Text style={styles.emptyMenuSubtext}>
              Please select a different course or check back later
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// Main App Component
const App = (): React.JSX.Element => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#0A0A0A' }
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Screen1" component={Screen1} />
        <Stack.Screen name="Screen2" component={Screen2} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

//styles for the design of
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A',
  },
  screenContainer: {
    flex: 1,
    backgroundColor: '#0A0A0A',
  },
  backgroundOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#0A0A0A',
    opacity: 0.95,
  },
  content: {
    flex: 1,
    paddingHorizontal: 30,
    justifyContent: 'space-between',
  },
  brandContainer: {
    alignItems: 'center',
    marginTop: height * 0.08,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F1F17',
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#2A5242',
  },
  statItem: {
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#D4AF37',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#C9B26D',
    letterSpacing: 1,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#2A5242',
  },
  staffBadge: {
    backgroundColor: '#D4AF37',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 12,
    marginTop: 10,
  },
  staffBadgeText: {
    color: '#0A0A0A',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#D4AF37',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 5,
  },
  logoIcon: {
    fontSize: 32,
    color: '#D4AF37',
  },
  brandTitle: {
    fontSize: 28,
    fontWeight: '300',
    color: '#D4AF37',
    letterSpacing: 8,
    marginBottom: 5,
  },
  brandSubtitle: {
    fontSize: 16,
    fontWeight: '400',
    color: '#C9B26D',
    letterSpacing: 6,
    marginBottom: 20,
  },
  divider: {
    width: 100,
    height: 1,
    backgroundColor: '#D4AF37',
    marginVertical: 15,
    opacity: 0.6,
  },
  tagline: {
    fontSize: 12,
    fontWeight: '300',
    color: '#C9B26D',
    letterSpacing: 3,
    opacity: 0.7,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: height * 0.12,
  },
  actionButton: {
    width: width * 0.38,
    height: 200,
    backgroundColor: '#0F1F17',
    borderRadius: 12,
    padding: 25,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2A5242',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
    overflow: 'hidden',
  },
  menuButton: {
    backgroundColor: '#0F1F17',
  },
  reservationButton: {
    backgroundColor: '#0A1510',
  },
  buttonSpacer: {
    width: 20,
  },
  buttonIcon: {
    fontSize: 32,
    marginBottom: 15,
    opacity: 0.9,
  },
  buttonTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4AF37',
    letterSpacing: 2,
    textAlign: 'center',
    marginBottom: 8,
  },
  buttonDescription: {
    fontSize: 11,
    fontWeight: '300',
    color: '#C9B26D',
    textAlign: 'center',
    lineHeight: 16,
    opacity: 0.8,
    letterSpacing: 1,
  },
  buttonHover: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: '#D4AF37',
    opacity: 0,
  },
  footer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  footerText: {
    fontSize: 10,
    fontWeight: '400',
    color: '#D4AF37',
    letterSpacing: 3,
    marginBottom: 10,
    opacity: 0.8,
  },
  footerDivider: {
    width: 60,
    height: 1,
    backgroundColor: '#D4AF37',
    marginBottom: 10,
    opacity: 0.4,
  },
  footerSubtext: {
    fontSize: 9,
    fontWeight: '300',
    color: '#C9B26D',
    letterSpacing: 1.5,
    opacity: 0.6,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#1A4D2E',
  },
  backButton: {
    padding: 10,
  },
  backButtonText: {
    color: '#D4AF37',
    fontSize: 24,
    fontWeight: '300',
  },
  headerTitle: {
    color: '#D4AF37',
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 2,
  },
  headerPlaceholder: {
    width: 40,
  },
  saveButton: {
    color: '#D4AF37',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 1,
  },
  // Course Selection Styles
  courseSelection: {
    marginBottom: 25,
  },
  courseSelectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4AF37',
    letterSpacing: 2,
    marginBottom: 10,
    textAlign: 'center',
  },
  courseFilterButtons: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 5,
  },
  courseFilterButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    backgroundColor: '#0F1F17',
    borderWidth: 1,
    borderColor: '#2A5242',
    borderRadius: 20,
  },
  courseFilterButtonSelected: {
    backgroundColor: '#D4AF37',
    borderColor: '#D4AF37',
  },
  courseFilterButtonText: {
    color: '#C9B26D',
    fontSize: 12,
    fontWeight: '500',
  },
  courseFilterButtonTextSelected: {
    color: '#0A0A0A',
    fontWeight: '600',
  },
  courseStats: {
    alignItems: 'center',
    marginTop: 10,
  },
  courseStatsText: {
    color: '#C9B26D',
    fontSize: 12,
    opacity: 0.8,
  },
  selectedCourseTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#D4AF37',
    letterSpacing: 2,
    marginBottom: 20,
    textAlign: 'center',
  },
  // Course buttons for staff members
  courseButtons: {
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 5,
  },
  courseButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#0A0A0A',
    borderWidth: 1,
    borderColor: '#2A5242',
    borderRadius: 8,
    marginRight: 8,
  },
  courseButtonSmall: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: '#0A0A0A',
    borderWidth: 1,
    borderColor: '#2A5242',
    borderRadius: 6,
    marginRight: 6,
  },
  courseButtonSelected: {
    backgroundColor: '#D4AF37',
    borderColor: '#D4AF37',
  },
  courseButtonText: {
    color: '#C9B26D',
    fontSize: 11,
    fontWeight: '500',
  },
  courseButtonTextSmall: {
    color: '#C9B26D',
    fontSize: 10,
    fontWeight: '500',
  },
  courseButtonTextSelected: {
    color: '#0A0A0A',
    fontWeight: '600',
  },
  courseContainer: {
    marginBottom: 10,
  },
  courseLabel: {
    color: '#C9B26D',
    fontSize: 12,
    marginBottom: 5,
  },
  // Updated Styles for staff members
  editorStats: {
    marginTop: 5,
  },
  editorStatText: {
    color: '#C9B26D',
    fontSize: 11,
    textAlign: 'center',
    opacity: 0.8,
  },
  itemCourse: {
    color: '#D4AF37',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
  },
  itemCourseBadge: {
    color: '#4A6659',
    fontSize: 10,
    fontWeight: '500',
    marginTop: 5,
    fontStyle: 'italic',
  },

  loginContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  loginContainer: {
    width: '100%',
    backgroundColor: '#0F1F17',
    padding: 30,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2A5242',
  },
  loginTitle: {
    fontSize: 24,
    fontWeight: '300',
    color: '#D4AF37',
    textAlign: 'center',
    marginBottom: 10,
    letterSpacing: 2,
  },
  loginSubtitle: {
    fontSize: 14,
    fontWeight: '300',
    color: '#C9B26D',
    textAlign: 'center',
    marginBottom: 30,
    opacity: 0.8,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#D4AF37',
    letterSpacing: 2,
    marginBottom: 8,
    opacity: 0.9,
  },
  input: {
    backgroundColor: '#0A0A0A',
    borderWidth: 1,
    borderColor: '#2A5242',
    borderRadius: 8,
    padding: 15,
    color: '#FFFFFF',
    fontSize: 16,
  },
  loginButton: {
    backgroundColor: '#D4AF37',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  loginButtonDisabled: {
    opacity: 0.6,
  },
  loginButtonText: {
    color: '#0A0A0A',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 1,
  },
  credentialsHint: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#0A0A0A',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2A5242',
  },
  credentialsHintText: {
    color: '#C9B26D',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    opacity: 0.7,
  },
  staffBanner: {
    backgroundColor: '#D4AF37',
    padding: 10,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: 'center',
  },
  staffBannerText: {
    color: '#0A0A0A',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  editorContent: {
    flex: 1,
    padding: 20,
  },
  addSection: {
    backgroundColor: '#0F1F17',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#2A5242',
  },
  editSection: {
    marginBottom: 40,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#D4AF37',
    letterSpacing: 2,
    marginBottom: 15,
    textAlign: 'center',
  },
  categoryContainer: {
    marginBottom: 15,
  },
  categoryLabel: {
    color: '#C9B26D',
    fontSize: 14,
    marginBottom: 8,
  },
  addButton: {
    backgroundColor: '#D4AF37',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#0A0A0A',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 1,
  },
  editableItem: {
    backgroundColor: '#0F1F17',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#2A5242',
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  itemCategory: {
    color: '#4A6659',
    fontSize: 10,
    fontWeight: '500',
    marginTop: 2,
  },
  deleteButton: {
    fontSize: 16,
  },
  editableInput: {
    backgroundColor: '#0A0A0A',
    borderWidth: 1,
    borderColor: '#2A5242',
    borderRadius: 6,
    padding: 10,
    color: '#FFFFFF',
    fontSize: 14,
    marginBottom: 8,
  },
  descriptionInput: {
    height: 60,
    textAlignVertical: 'top',
  },
  availabilityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  availabilityText: {
    color: '#C9B26D',
    fontSize: 14,
  },
  menuContent: {
    flex: 1,
    padding: 20,
  },
  menuTitle: {
    fontSize: 32,
    fontWeight: '300',
    color: '#D4AF37',
    textAlign: 'center',
    marginBottom: 5,
    letterSpacing: 2,
  },
  menuSubtitle: {
    fontSize: 16,
    fontWeight: '300',
    color: '#C9B26D',
    textAlign: 'center',
    marginBottom: 30,
    opacity: 0.8,
  },
  menuSection: {
    marginBottom: 30,
  },
  categoryTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#D4AF37',
    letterSpacing: 3,
    marginBottom: 15,
    textAlign: 'center',
  },
  menuItem: {
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#1A4D2E',
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#FFFFFF',
    flex: 1,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: '500',
    color: '#D4AF37',
  },
  itemDescription: {
    fontSize: 14,
    fontWeight: '300',
    color: '#C9B26D',
    fontStyle: 'italic',
    lineHeight: 20,
  },
  emptyMenu: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyMenuText: {
    fontSize: 18,
    color: '#D4AF37',
    marginBottom: 10,
    textAlign: 'center',
  },
  emptyMenuSubtext: {
    fontSize: 14,
    color: '#C9B26D',
    textAlign: 'center',
  },
});

export default App;
