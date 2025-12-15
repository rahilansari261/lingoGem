import React, { useState, useEffect, useRef } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  ScrollView, 
  SafeAreaView, 
  StatusBar,
  Dimensions,
  Animated,
  Image
} from 'react-native';
import { 
  X, 
  Check, 
  ChevronRight, 
  Star, 
  Home, 
  User, 
  Trophy, 
  Shield, 
  Gift, 
  Lock, 
  Volume2 
} from 'lucide-react-native';

// --- Constants & Types ---
const { width } = Dimensions.get('window');
const COLORS = {
  background: '#131F24',
  cardBg: '#131F24', // Dark background for cards (transparent/bordered)
  cardBorder: '#37464F',
  cardActiveBg: '#1D2B36',
  cardActiveBorder: '#1CB0F6',
  primary: '#58CC02',
  primaryDark: '#46A302',
  secondary: '#1CB0F6',
  secondaryDark: '#1899D6',
  white: '#FFFFFF',
  gray: '#AFAFAF',
  darkGray: '#202F36',
  highlight: '#FFC800',
  error: '#FF4B4B'
};

type ScreenName = 'SPLASH' | 'LANGUAGE' | 'PROFICIENCY' | 'SOURCE' | 'REASON' | 'GOAL' | 'LOADING' | 'HOME' | 'PROFILE';

// --- Reusable Components ---

const DuoButton = ({ 
  onPress, 
  title, 
  variant = 'primary', 
  disabled = false, 
  style 
}: any) => {
  const [isPressed, setIsPressed] = useState(false);
  
  const bgColor = variant === 'primary' ? COLORS.primary : COLORS.background;
  const borderColor = variant === 'primary' ? COLORS.primaryDark : COLORS.cardBorder;
  const textColor = variant === 'primary' ? COLORS.background : COLORS.white; // Text on green is dark in Duo dark mode usually, or white. Let's stick to dark on green for contrast or white. Screenshots show Black text on Green button.
  
  return (
    <TouchableOpacity
      activeOpacity={1}
      onPressIn={() => setIsPressed(true)}
      onPressOut={() => setIsPressed(false)}
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.buttonContainer,
        {
          backgroundColor: bgColor,
          borderColor: borderColor,
          borderBottomWidth: isPressed ? 0 : 4,
          transform: [{ translateY: isPressed ? 4 : 0 }],
          opacity: disabled ? 0.5 : 1
        },
        style
      ]}
    >
      <Text style={[styles.buttonText, { color: variant === 'primary' ? '#000' : COLORS.gray }]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const SelectionCard = ({ label, icon, selected, onPress }: any) => (
  <TouchableOpacity 
    style={[
      styles.selectionCard, 
      selected && styles.selectionCardSelected
    ]} 
    onPress={onPress}
    activeOpacity={0.7}
  >
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      {icon && <Text style={{ fontSize: 24, marginRight: 12 }}>{icon}</Text>}
      <Text style={[styles.selectionText, selected && { color: COLORS.secondary }]}>{label}</Text>
    </View>
    {selected && (
        <View style={styles.radioSelected}>
            <Check size={16} color="white" strokeWidth={4} />
        </View>
    )}
    {!selected && (
         <View style={styles.radioUnselected} />
    )}
  </TouchableOpacity>
);

const ProgressBar = ({ progress }: { progress: number }) => (
  <View style={styles.progressContainer}>
    <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
  </View>
);

const Mascot = ({ text }: { text?: string }) => (
  <View style={styles.mascotContainer}>
    <Text style={{ fontSize: 80 }}>🦉</Text>
    {text && (
      <View style={styles.speechBubble}>
        <Text style={styles.speechText}>{text}</Text>
        <View style={styles.speechTail} />
      </View>
    )}
  </View>
);

// --- Screens ---

const SplashScreen = ({ onNext }: any) => (
  <View style={styles.centerContainer}>
    <Mascot text="Hi there! I'm Duo!" />
    <View style={styles.footer}>
      <DuoButton title="CONTINUE" onPress={onNext} />
    </View>
  </View>
);

const LoadingScreen = ({ onNext }: any) => {
    useEffect(() => {
        const timer = setTimeout(onNext, 2500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <View style={styles.centerContainer}>
             <Mascot />
             <Text style={styles.title}>Course is being prepared...</Text>
             <Text style={styles.subtitle}>Joining 3.2 million people learning English on Duolingo!</Text>
        </View>
    )
}

const SelectionScreen = ({ 
  title, 
  options, 
  progress, 
  onNext, 
  onBack,
  multiSelect = false
}: any) => {
  const [selected, setSelected] = useState<string[]>([]);

  const toggleOption = (id: string) => {
    if (multiSelect) {
      if (selected.includes(id)) setSelected(selected.filter(i => i !== id));
      else setSelected([...selected, id]);
    } else {
      setSelected([id]);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        {onBack && (
          <TouchableOpacity onPress={onBack} style={{ marginRight: 16 }}>
            <X color={COLORS.gray} size={28} />
          </TouchableOpacity>
        )}
        <ProgressBar progress={progress} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
            <Mascot />
            <View style={[styles.speechBubble, { marginLeft: 10, flex: 1 }]}>
                <Text style={styles.speechText}>{title}</Text>
                <View style={[styles.speechTail, { left: -8, bottom: 20, transform: [{rotate: '90deg'}] }]} />
            </View>
        </View>

        {options.map((opt: any) => (
          <SelectionCard
            key={opt.id}
            label={opt.label}
            icon={opt.icon}
            selected={selected.includes(opt.id)}
            onPress={() => toggleOption(opt.id)}
          />
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <DuoButton 
          title="CONTINUE" 
          disabled={selected.length === 0} 
          onPress={onNext} 
        />
      </View>
    </SafeAreaView>
  );
};

const HomeScreen = ({ onNavigate }: any) => {
  const lessons = Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    locked: i > 2,
    completed: i < 2,
    stars: i < 2 ? 3 : 0,
    type: i === 3 ? 'chest' : i === 7 ? 'trophy' : 'star'
  }));

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ fontSize: 24, marginRight: 8 }}>🇮🇳</Text>
        </View>
        <View style={styles.statPill}>
            <Text style={{ color: COLORS.error, fontWeight: 'bold', marginRight: 4 }}>🔥</Text>
            <Text style={{ color: COLORS.error, fontWeight: 'bold' }}>0</Text>
        </View>
        <View style={styles.statPill}>
            <Text style={{ color: COLORS.secondary, fontWeight: 'bold', marginRight: 4 }}>💎</Text>
            <Text style={{ color: COLORS.secondary, fontWeight: 'bold' }}>246</Text>
        </View>
        <View style={styles.statPill}>
            <Text style={{ color: COLORS.error, fontWeight: 'bold', marginRight: 4 }}>❤️</Text>
            <Text style={{ color: COLORS.error, fontWeight: 'bold' }}>5</Text>
        </View>
      </View>

      <View style={styles.unitHeader}>
         <View>
            <Text style={styles.unitSubtext}>SECTION 1, UNIT 1</Text>
            <Text style={styles.unitTitle}>Pair letters and sounds</Text>
         </View>
         <View style={styles.guideIcon}>
            <Text style={{fontSize: 20}}>📖</Text>
         </View>
      </View>

      <ScrollView contentContainerStyle={styles.pathContainer}>
        {lessons.map((lesson, index) => {
          // Sine wave path logic
          const amplitude = 70;
          const xOffset = Math.sin(index * 0.9) * amplitude;
          
          return (
            <View key={index} style={[styles.nodeRow, { transform: [{ translateX: xOffset }] }]}>
              <TouchableOpacity 
                style={[
                    styles.node, 
                    lesson.completed ? styles.nodeCompleted : lesson.locked ? styles.nodeLocked : styles.nodeActive
                ]}
                activeOpacity={0.9}
              >
                {lesson.type === 'chest' ? (
                     <Gift color={lesson.locked ? COLORS.gray : COLORS.highlight} size={32} />
                ) : lesson.type === 'trophy' ? (
                     <Trophy color={lesson.locked ? COLORS.gray : COLORS.highlight} size={32} />
                ) : lesson.completed ? (
                    <Check color={COLORS.white} size={32} strokeWidth={4} />
                ) : (
                    <Star color={COLORS.white} size={32} fill={COLORS.white} />
                )}
                
                {/* 3D Effect for Node */}
                <View style={[
                    styles.nodeShadow, 
                    lesson.completed ? { backgroundColor: COLORS.highlight } : 
                    lesson.locked ? { backgroundColor: COLORS.cardBorder } : { backgroundColor: COLORS.primaryDark }
                ]} />
              </TouchableOpacity>
            </View>
          );
        })}
        <Mascot />
        <View style={{height: 100}} />
      </ScrollView>
      
      {/* Bottom Tab Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.tabItem}>
            <Home color={COLORS.primary} size={28} fill={COLORS.primary} opacity={0.2} />
            <Home color={COLORS.primary} size={28} style={{position: 'absolute'}} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
            <Text style={{fontSize: 26, opacity: 0.5}}>क</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
             <User color={COLORS.gray} size={28} onPress={() => onNavigate('PROFILE')} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
             <Shield color={COLORS.gray} size={28} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
             <Trophy color={COLORS.gray} size={28} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const ProfileScreen = ({ onNavigate }: any) => (
  <SafeAreaView style={styles.container}>
     <View style={styles.profileHeader}>
        <View style={{flex: 1}} />
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={{flex: 1, alignItems: 'flex-end'}}>
             <Text style={{fontSize: 24}}>⚙️</Text>
        </View>
     </View>

     <ScrollView contentContainerStyle={{padding: 20}}>
         <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start'}}>
             <View>
                 <Text style={styles.profileName}>Rahil</Text>
                 <Text style={styles.profileHandle}>@maverick.ansari</Text>
                 <Text style={styles.profileJoinDate}>Joined September 2016</Text>
                 <View style={{flexDirection: 'row', marginTop: 12, gap: 16}}>
                     <Text style={styles.profileStat}>Followers <Text style={{fontWeight: 'bold', color: COLORS.white}}>12</Text></Text>
                     <Text style={styles.profileStat}>Following <Text style={{fontWeight: 'bold', color: COLORS.white}}>9</Text></Text>
                 </View>
             </View>
             <View style={styles.avatarLarge}>
                  <Text style={{fontSize: 50}}>🟤</Text>
             </View>
         </View>

         <View style={{flexDirection: 'row', gap: 10, marginVertical: 20}}>
             <TouchableOpacity style={[styles.buttonContainer, {flex: 1, height: 45, backgroundColor: COLORS.secondary, borderColor: COLORS.secondaryDark, borderBottomWidth: 4}]}>
                  <Text style={[styles.buttonText, {color: COLORS.background}]}>ADD FRIENDS</Text>
             </TouchableOpacity>
             <TouchableOpacity style={[styles.buttonContainer, {width: 50, height: 45, backgroundColor: COLORS.background, borderColor: COLORS.cardBorder, borderBottomWidth: 4, borderWidth: 2}]}>
                  <Text style={{fontSize: 20}}>📤</Text>
             </TouchableOpacity>
         </View>

         <View style={styles.divider} />

         <Text style={styles.sectionTitle}>Overview</Text>
         <View style={styles.statsGrid}>
             <View style={styles.statBox}>
                 <Text style={{fontSize: 24, marginBottom: 4}}>🔥</Text>
                 <Text style={styles.statValue}>0</Text>
                 <Text style={styles.statLabel}>Day streak</Text>
             </View>
             <View style={styles.statBox}>
                 <Text style={{fontSize: 24, marginBottom: 4}}>⚡</Text>
                 <Text style={styles.statValue}>9850 XP</Text>
                 <Text style={styles.statLabel}>Total XP</Text>
             </View>
             <View style={styles.statBox}>
                 <Text style={{fontSize: 24, marginBottom: 4}}>🛡️</Text>
                 <Text style={styles.statValue}>Emerald</Text>
                 <Text style={styles.statLabel}>Current league</Text>
             </View>
             <View style={styles.statBox}>
                 <Text style={{fontSize: 24, marginBottom: 4}}>🇮🇳</Text>
                 <Text style={styles.statValue}>8</Text>
                 <Text style={styles.statLabel}>Hindi Score</Text>
             </View>
         </View>

         <Text style={styles.sectionTitle}>Achievements</Text>
         <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{marginTop: 10}}>
             {[1,2,3].map(i => (
                 <View key={i} style={styles.badge}>
                      <View style={{width: 60, height: 60, backgroundColor: COLORS.highlight, borderRadius: 30, marginBottom: 8}} />
                      <Text style={{color: COLORS.white, fontWeight: 'bold'}}>Level {i}</Text>
                 </View>
             ))}
         </ScrollView>

     </ScrollView>
     
     {/* Bottom Bar reused */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.tabItem} onPress={() => onNavigate('HOME')}>
            <Home color={COLORS.gray} size={28} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
            <Text style={{fontSize: 26, opacity: 0.5}}>क</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
             <User color={COLORS.secondary} size={28} fill={COLORS.secondary} opacity={0.2} />
             <User color={COLORS.secondary} size={28} style={{position: 'absolute'}} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
             <Shield color={COLORS.gray} size={28} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
             <Trophy color={COLORS.gray} size={28} />
        </TouchableOpacity>
      </View>
  </SafeAreaView>
)


// --- Main App Logic ---

export default function App() {
  const [screen, setScreen] = useState<ScreenName>('SPLASH');

  const renderScreen = () => {
    switch(screen) {
      case 'SPLASH':
        return <SplashScreen onNext={() => setScreen('LANGUAGE')} />;
      case 'LANGUAGE':
        return (
          <SelectionScreen 
            title="What would you like to learn?"
            progress={0.1}
            onBack={() => setScreen('SPLASH')}
            onNext={() => setScreen('PROFICIENCY')}
            options={[
              { id: 'hi', label: 'Hindi', icon: '🇮🇳' },
              { id: 'en', label: 'English', icon: '🇺🇸' },
              { id: 'es', label: 'Spanish', icon: '🇪🇸' },
              { id: 'fr', label: 'French', icon: '🇫🇷' },
              { id: 'de', label: 'German', icon: '🇩🇪' },
            ]}
          />
        );
      case 'PROFICIENCY':
        return (
          <SelectionScreen 
            title="How much Hindi do you know?"
            progress={0.3}
            onBack={() => setScreen('LANGUAGE')}
            onNext={() => setScreen('SOURCE')}
            options={[
              { id: '1', label: 'I\'m new to Hindi', icon: '📊' },
              { id: '2', label: 'I know some common words', icon: '💬' },
              { id: '3', label: 'I can have basic conversations', icon: '🗣️' },
            ]}
          />
        );
      case 'SOURCE':
         return (
             <SelectionScreen
                title="How did you hear about Duolingo?"
                progress={0.5}
                onBack={() => setScreen('PROFICIENCY')}
                onNext={() => setScreen('REASON')}
                options={[
                    { id: 'news', label: 'News/Article/Blog', icon: '📰'},
                    { id: 'yt', label: 'YouTube', icon: '▶️'},
                    { id: 'tv', label: 'TV', icon: '📺'},
                    { id: 'tik', label: 'TikTok', icon: '🎵'},
                ]}
             />
         )
      case 'REASON':
        return (
          <SelectionScreen 
            title="Why are you learning Hindi?"
            progress={0.7}
            onBack={() => setScreen('SOURCE')}
            onNext={() => setScreen('GOAL')}
            multiSelect
            options={[
              { id: 'travel', label: 'Prepare for travel', icon: '✈️' },
              { id: 'career', label: 'Boost my career', icon: '💼' },
              { id: 'people', label: 'Connect with people', icon: '🫂' },
              { id: 'fun', label: 'Just for fun', icon: '🎉' },
            ]}
          />
        );
      case 'GOAL':
        return (
          <SelectionScreen 
            title="What's your daily learning goal?"
            progress={0.9}
            onBack={() => setScreen('REASON')}
            onNext={() => setScreen('LOADING')}
            options={[
              { id: 'casual', label: 'Casual (3 min/day)' },
              { id: 'regular', label: 'Regular (10 min/day)' },
              { id: 'serious', label: 'Serious (15 min/day)' },
              { id: 'intense', label: 'Intense (30 min/day)' },
            ]}
          />
        );
      case 'LOADING':
          return <LoadingScreen onNext={() => setScreen('HOME')} />
      case 'HOME':
        return <HomeScreen onNavigate={setScreen} />;
      case 'PROFILE':
        return <ProfileScreen onNavigate={setScreen} />;
      default:
        return <SplashScreen />;
    }
  };

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      <View style={styles.appContainer}>
        {renderScreen()}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  centerContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  // Header & Bars
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  progressContainer: {
    flex: 1,
    height: 16,
    backgroundColor: '#37464F',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 10,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: COLORS.cardBorder
  },
  statPill: {
      flexDirection: 'row',
      alignItems: 'center',
  },
  unitHeader: {
      backgroundColor: COLORS.primary,
      padding: 16,
      marginHorizontal: 16,
      marginTop: 20,
      borderRadius: 16,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderBottomWidth: 4,
      borderColor: COLORS.primaryDark
  },
  unitSubtext: {
      color: COLORS.primaryDark,
      fontWeight: '800',
      textTransform: 'uppercase',
      fontSize: 12,
      marginBottom: 4
  },
  unitTitle: {
      color: COLORS.white,
      fontWeight: 'bold',
      fontSize: 18
  },
  guideIcon: {
      width: 40,
      height: 40,
      backgroundColor: 'rgba(0,0,0,0.1)',
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center'
  },
  // Content
  scrollContent: {
    padding: 24,
    paddingBottom: 120,
  },
  title: {
      fontSize: 22,
      fontWeight: 'bold',
      color: COLORS.white,
      textAlign: 'center',
      marginTop: 20
  },
  subtitle: {
      fontSize: 16,
      color: COLORS.gray,
      textAlign: 'center',
      marginTop: 10,
      lineHeight: 24
  },
  // Mascot & Speech
  mascotContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  speechBubble: {
    borderWidth: 2,
    borderColor: '#37464F',
    borderRadius: 16,
    padding: 16,
    backgroundColor: COLORS.background,
    position: 'relative',
  },
  speechText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 24,
  },
  speechTail: {
    position: 'absolute',
    bottom: -10,
    left: '50%',
    marginLeft: -10,
    width: 20,
    height: 20,
    backgroundColor: COLORS.background,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    borderColor: '#37464F',
    transform: [{ rotate: '45deg' }]
  },
  // Selection Cards
  selectionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderWidth: 2,
    borderColor: COLORS.cardBorder,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    minHeight: 60,
  },
  selectionCardSelected: {
    backgroundColor: '#1CB0F620',
    borderColor: COLORS.secondary,
  },
  selectionText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  radioUnselected: {
      width: 24,
      height: 24,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: COLORS.cardBorder
  },
  radioSelected: {
      width: 24,
      height: 24,
      borderRadius: 12,
      backgroundColor: COLORS.secondary,
      borderColor: COLORS.secondary,
      borderWidth: 2,
      justifyContent: 'center',
      alignItems: 'center'
  },
  // Buttons
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: COLORS.background,
    borderTopWidth: 2,
    borderTopColor: COLORS.cardBorder,
  },
  buttonContainer: {
    height: 50,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    borderWidth: 0, // Border controlled by color prop usually
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.8,
  },
  // Path
  pathContainer: {
      paddingVertical: 40,
      alignItems: 'center'
  },
  nodeRow: {
      marginVertical: 10,
      width: width,
      alignItems: 'center',
      justifyContent: 'center',
  },
  node: {
      width: 70,
      height: 70,
      borderRadius: 35,
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 10
  },
  nodeActive: {
      backgroundColor: COLORS.primary,
  },
  nodeLocked: {
      backgroundColor: '#202F36',
  },
  nodeCompleted: {
      backgroundColor: COLORS.highlight,
  },
  nodeShadow: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: -6,
      borderRadius: 35,
      zIndex: -1
  },
  // Bottom Bar
  bottomBar: {
      height: 80,
      flexDirection: 'row',
      backgroundColor: COLORS.background,
      borderTopWidth: 2,
      borderTopColor: COLORS.cardBorder,
      justifyContent: 'space-around',
      alignItems: 'center',
      paddingBottom: 10
  },
  tabItem: {
      padding: 10,
      justifyContent: 'center',
      alignItems: 'center'
  },
  // Profile
  profileHeader: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 16,
      borderBottomWidth: 2,
      borderBottomColor: COLORS.cardBorder
  },
  headerTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: COLORS.gray
  },
  profileName: {
      fontSize: 24,
      fontWeight: 'bold',
      color: COLORS.white,
      marginTop: 10
  },
  profileHandle: {
      color: COLORS.gray,
      marginBottom: 8
  },
  profileJoinDate: {
      color: COLORS.gray,
      fontSize: 12
  },
  profileStat: {
      color: COLORS.gray,
      fontSize: 14
  },
  avatarLarge: {
      width: 80,
      height: 80,
      backgroundColor: '#9558B5', // Purple from screenshot
      borderRadius: 40,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 2,
      borderColor: COLORS.background, // Should be dashed in design but simple here
  },
  divider: {
      height: 2,
      backgroundColor: COLORS.cardBorder,
      marginVertical: 20
  },
  sectionTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      color: COLORS.white,
      marginBottom: 16
  },
  statsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 12
  },
  statBox: {
      width: '48%',
      borderWidth: 2,
      borderColor: COLORS.cardBorder,
      borderRadius: 16,
      padding: 16
  },
  statValue: {
      fontSize: 18,
      fontWeight: 'bold',
      color: COLORS.white
  },
  statLabel: {
      fontSize: 14,
      color: COLORS.gray
  },
  badge: {
      alignItems: 'center',
      marginRight: 20
  }
});
