import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  ScrollView, 
  SafeAreaView, 
  StatusBar,
  Dimensions
} from 'react-native';
import { 
  X, 
  Check, 
  Star, 
  Home, 
  User, 
  Trophy, 
  Shield, 
  Gift,
  Volume2
} from 'lucide-react';

// --- Constants & Types ---
const { width } = Dimensions.get('window');

// Duolingo Dark Theme Colors
const COLORS = {
  background: '#131F24',      // Main Dark Background
  cardBg: '#131F24',
  cardBorder: '#37464F',      // Dark Gray Border
  cardHover: '#1D2B36',
  
  primary: '#58CC02',         // Green
  primaryDark: '#46A302',     // Dark Green (Shadow)
  
  secondary: '#1CB0F6',       // Blue
  secondaryDark: '#1899D6',   // Dark Blue (Shadow)
  
  highlight: '#FFC800',       // Yellow/Gold
  highlightDark: '#E5B400',
  
  purple: '#9558B5',
  
  white: '#FFFFFF',
  gray: '#AFAFAF',
  darkGray: '#4B4B4B',
  
  error: '#FF4B4B',
  
  progressTrack: '#37464F'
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
  
  let bgColor = COLORS.primary;
  let borderColor = COLORS.primaryDark;
  let textColor = '#000000'; // Black text on Green

  if (variant === 'secondary') {
    bgColor = COLORS.background;
    borderColor = COLORS.cardBorder;
    textColor = COLORS.secondary;
  } else if (variant === 'outline') {
    bgColor = 'transparent';
    borderColor = COLORS.cardBorder;
    textColor = COLORS.white;
  } else if (variant === 'ghost') {
    bgColor = 'transparent';
    borderColor = 'transparent';
    textColor = COLORS.secondary;
  }

  // Override for specific 'continue' button look in dark mode (Green with black text)
  if (variant === 'primary') {
     textColor = '#131F24'; 
  }

  return (
    <TouchableOpacity
      activeOpacity={1}
      onPressIn={() => !disabled && setIsPressed(true)}
      onPressOut={() => !disabled && setIsPressed(false)}
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.buttonContainer,
        {
          backgroundColor: bgColor,
          borderColor: borderColor,
          borderBottomWidth: isPressed ? 0 : 4,
          borderWidth: variant === 'outline' ? 2 : 0,
          transform: [{ translateY: isPressed ? 4 : 0 }],
          opacity: disabled ? 0.5 : 1
        },
        style
      ]}
    >
      <Text style={[styles.buttonText, { color: textColor }]}>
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
      {icon && <Text style={{ fontSize: 24, marginRight: 16 }}>{icon}</Text>}
      <Text style={[styles.selectionText, selected && { color: COLORS.secondary }]}>{label}</Text>
    </View>
    
    <View style={[
        styles.radioCircle,
        selected ? styles.radioSelected : styles.radioUnselected
    ]}>
        {selected && <Check size={14} color="white" strokeWidth={4} />}
    </View>
  </TouchableOpacity>
);

const ProgressBar = ({ progress }: { progress: number }) => (
  <View style={styles.progressTrack}>
    <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
  </View>
);

const Mascot = ({ text }: { text?: string }) => (
  <View style={styles.mascotContainer}>
    {/* Emoji as Mascot Placeholder */}
    <Text style={{ fontSize: 90 }}>🦉</Text>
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
             <Text style={{ fontSize: 80, marginBottom: 20 }}>🦉</Text>
             <Text style={styles.loadingTitle}>Course is being prepared...</Text>
             <Text style={styles.loadingSubtitle}>Joining 3.2 million people learning English on Duolingo!</Text>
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
      {/* Custom Header */}
      <View style={styles.header}>
        {onBack && (
          <TouchableOpacity onPress={onBack} style={{ marginRight: 16 }}>
            <X color={COLORS.gray} size={28} />
          </TouchableOpacity>
        )}
        <ProgressBar progress={progress} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 30, paddingHorizontal: 4 }}>
            <Text style={{ fontSize: 60, marginRight: 10 }}>🦉</Text>
            <View style={[styles.speechBubble, { flex: 1 }]}>
                <Text style={styles.speechText}>{title}</Text>
                <View style={[styles.speechTail, { 
                    left: -10, 
                    bottom: '50%',
                    top: '50%',
                    transform: [{rotate: '90deg'}, {translateX: 6}] 
                }]} />
            </View>
        </View>

        <View style={styles.optionsContainer}>
            {options.map((opt: any) => (
              <SelectionCard
                key={opt.id}
                label={opt.label}
                icon={opt.icon}
                selected={selected.includes(opt.id)}
                onPress={() => toggleOption(opt.id)}
              />
            ))}
        </View>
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
  // Mock Data for the Path
  const nodes = [
    { id: 1, status: 'completed', type: 'star', color: COLORS.primary },
    { id: 2, status: 'completed', type: 'star', color: COLORS.primary },
    { id: 3, status: 'completed', type: 'chest', color: COLORS.highlight },
    { id: 4, status: 'active', type: 'star', color: COLORS.primary },
    { id: 5, status: 'locked', type: 'star', color: COLORS.gray },
    { id: 6, status: 'locked', type: 'trophy', color: COLORS.gray },
    { id: 7, status: 'locked', type: 'star', color: COLORS.gray },
    { id: 8, status: 'locked', type: 'star', color: COLORS.gray },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.flagButton}>
            <Text style={{ fontSize: 22 }}>🇮🇳</Text>
        </TouchableOpacity>
        
        <View style={styles.statContainer}>
            <Text style={{fontSize: 16, marginRight: 4}}>🔥</Text>
            <Text style={[styles.statText, {color: COLORS.highlight}]}>0</Text>
        </View>
        
        <View style={styles.statContainer}>
            <Text style={{fontSize: 16, marginRight: 4}}>💎</Text>
            <Text style={[styles.statText, {color: COLORS.secondary}]}>246</Text>
        </View>
        
        <View style={styles.statContainer}>
            <Text style={{fontSize: 16, marginRight: 4}}>❤️</Text>
            <Text style={[styles.statText, {color: COLORS.error}]}>5</Text>
        </View>
      </View>

      <View style={styles.unitHeader}>
         <View style={{flex: 1}}>
            <Text style={styles.unitSectionText}>SECTION 1, UNIT 1</Text>
            <Text style={styles.unitTitleText}>Pair letters and sounds</Text>
         </View>
         <TouchableOpacity style={styles.guideButton}>
            <Text style={{fontSize: 20}}>📖</Text>
         </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.pathScroll}>
        <View style={styles.pathWrapper}>
            {nodes.map((node, index) => {
              // Sine wave calculation
              const xOffset = Math.sin(index * 0.8) * 60;
              const isActive = node.status === 'active';
              
              return (
                <View 
                    key={node.id} 
                    style={[
                        styles.nodeRow, 
                        { transform: [{ translateX: xOffset }] }
                    ]}
                >
                  <TouchableOpacity 
                    activeOpacity={0.9}
                    style={[
                        styles.circleNode,
                        { backgroundColor: node.status === 'locked' ? '#202F36' : node.color }
                    ]}
                  >
                    {/* Icon */}
                    {node.type === 'chest' ? (
                         <Gift size={32} color={node.status === 'locked' ? '#4B4B4B' : '#8A5902'} fill={node.status === 'locked' ? '#4B4B4B' : '#FFC800'} />
                    ) : node.type === 'trophy' ? (
                         <Trophy size={32} color={node.status === 'locked' ? '#4B4B4B' : '#C78D00'} />
                    ) : node.status === 'completed' ? (
                        <Check size={36} color="#00000040" strokeWidth={4} />
                    ) : (
                        <Star size={32} color="#FFFFFF" fill="#FFFFFF" />
                    )}

                    {/* Active State Tooltip */}
                    {isActive && (
                        <View style={styles.startTooltip}>
                            <Text style={styles.startTooltipText}>START</Text>
                            <View style={styles.tooltipArrow} />
                        </View>
                    )}
                  </TouchableOpacity>
                  
                  {/* 3D Depth Layer */}
                  <View style={[
                      styles.nodeDepth,
                      { 
                          backgroundColor: node.status === 'locked' ? '#141D22' : 
                                           node.type === 'chest' ? '#B58900' :
                                           node.color === COLORS.primary ? COLORS.primaryDark : COLORS.secondaryDark 
                      }
                  ]} />
                </View>
              );
            })}
        </View>
        
        <View style={{ alignItems: 'center', marginTop: 40 }}>
            <Text style={{fontSize: 80}}>🦉</Text>
        </View>
        <View style={{height: 120}} />
      </ScrollView>
      
      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
            <Home size={28} color={COLORS.primary} fill={COLORS.primary} strokeWidth={2.5} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
             <Text style={{fontSize: 24, color: COLORS.gray, fontWeight: 'bold', opacity: 0.7}}>क</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => onNavigate('PROFILE')}>
             <User size={28} color={COLORS.gray} strokeWidth={2.5} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
             <Shield size={28} color={COLORS.gray} strokeWidth={2.5} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
             <Trophy size={28} color={COLORS.gray} strokeWidth={2.5} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const ProfileScreen = ({ onNavigate }: any) => (
  <SafeAreaView style={styles.container}>
     <View style={styles.profileHeader}>
        <View style={{flex: 1}} />
        <Text style={styles.screenTitle}>Profile</Text>
        <View style={{flex: 1, alignItems: 'flex-end'}}>
             <Text style={{fontSize: 24}}>⚙️</Text>
        </View>
     </View>

     <ScrollView contentContainerStyle={{padding: 20}}>
         <View style={styles.profileCard}>
             <View style={{flex: 1}}>
                 <Text style={styles.profileName}>Rahil</Text>
                 <Text style={styles.profileUsername}>@maverick.ansari</Text>
                 <Text style={styles.profileJoin}>Joined September 2016</Text>
                 
                 <View style={styles.followStats}>
                     <View style={{marginRight: 20}}>
                         <Text style={styles.followLabel}>Followers</Text>
                         <Text style={styles.followCount}>12</Text>
                     </View>
                     <View>
                         <Text style={styles.followLabel}>Following</Text>
                         <Text style={styles.followCount}>9</Text>
                     </View>
                 </View>
             </View>
             <View style={styles.avatarContainer}>
                 <Text style={{fontSize: 40}}>🟤</Text>
             </View>
         </View>

         <View style={styles.actionRow}>
             <TouchableOpacity style={[styles.actionButton, { flex: 1, marginRight: 10, backgroundColor: COLORS.secondary, borderColor: COLORS.secondaryDark }]}>
                  <Text style={styles.actionButtonText}>ADD FRIENDS</Text>
             </TouchableOpacity>
             <TouchableOpacity style={[styles.actionButton, { width: 50, backgroundColor: 'transparent', borderColor: COLORS.cardBorder, borderWidth: 2 }]}>
                  <Text style={{fontSize: 20}}>📤</Text>
             </TouchableOpacity>
         </View>

         <View style={styles.divider} />

         <Text style={styles.sectionHeader}>Overview</Text>
         <View style={styles.statsRow}>
             <View style={styles.statCard}>
                 <Text style={{fontSize: 24}}>🔥</Text>
                 <Text style={styles.statVal}>0</Text>
                 <Text style={styles.statLbl}>Day streak</Text>
             </View>
             <View style={styles.statCard}>
                 <Text style={{fontSize: 24}}>⚡</Text>
                 <Text style={styles.statVal}>9850 XP</Text>
                 <Text style={styles.statLbl}>Total XP</Text>
             </View>
         </View>
         <View style={[styles.statsRow, {marginTop: 10}]}>
             <View style={styles.statCard}>
                 <Text style={{fontSize: 24}}>🛡️</Text>
                 <Text style={styles.statVal}>Emerald</Text>
                 <Text style={styles.statLbl}>Current league</Text>
             </View>
             <View style={styles.statCard}>
                 <Text style={{fontSize: 24}}>🇮🇳</Text>
                 <Text style={styles.statVal}>8</Text>
                 <Text style={styles.statLbl}>Hindi Score</Text>
             </View>
         </View>

         <Text style={[styles.sectionHeader, {marginTop: 30}]}>Achievements</Text>
         <ScrollView horizontal showsHorizontalScrollIndicator={false}>
             <View style={styles.badgeItem}>
                  <View style={styles.badgeCircle} />
                  <Text style={styles.badgeText}>Level 1</Text>
             </View>
             <View style={styles.badgeItem}>
                  <View style={[styles.badgeCircle, {backgroundColor: '#B58900'}]} />
                  <Text style={styles.badgeText}>Level 10</Text>
             </View>
             <View style={styles.badgeItem}>
                  <View style={[styles.badgeCircle, {backgroundColor: COLORS.secondary}]} />
                  <Text style={styles.badgeText}>Level 5</Text>
             </View>
         </ScrollView>
     </ScrollView>

     {/* Bottom Nav Reused */}
     <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => onNavigate('HOME')}>
            <Home size={28} color={COLORS.gray} strokeWidth={2.5} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
             <Text style={{fontSize: 24, color: COLORS.gray, fontWeight: 'bold', opacity: 0.7}}>क</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
             <User size={28} color={COLORS.secondary} fill={COLORS.secondary} strokeWidth={2.5} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
             <Shield size={28} color={COLORS.gray} strokeWidth={2.5} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
             <Trophy size={28} color={COLORS.gray} strokeWidth={2.5} />
        </TouchableOpacity>
      </View>
  </SafeAreaView>
);

// --- Main App Component ---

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
              { id: 'jp', label: 'Japanese', icon: '🇯🇵' },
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
              { id: '4', label: 'I can talk about various topics', icon: '📈' },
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
                    { id: 'google', label: 'Google Search', icon: '🔍'},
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
              { id: 'people', label: 'Connect with people', icon: '🫂' },
              { id: 'career', label: 'Boost my career', icon: '💼' },
              { id: 'edu', label: 'Support my education', icon: '🎓' },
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
              { id: 'casual', label: 'Casual (3 min / day)' },
              { id: 'regular', label: 'Regular (10 min / day)' },
              { id: 'serious', label: 'Serious (15 min / day)' },
              { id: 'intense', label: 'Intense (30 min / day)' },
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
    <View style={styles.appContainer}>
        <StatusBar barStyle="light-content" />
        {renderScreen()}
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    height: '100%',
    width: '100%'
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    width: '100%',
    maxWidth: 500, // Mobile constraints for web view
    alignSelf: 'center',
    borderRightWidth: 1,
    borderLeftWidth: 1,
    borderColor: '#333'
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: COLORS.background,
  },
  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    height: 60
  },
  progressTrack: {
    flex: 1,
    height: 16,
    backgroundColor: COLORS.progressTrack,
    borderRadius: 8,
    marginLeft: 16,
    overflow: 'hidden'
  },
  progressBar: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 8
  },
  // Typography
  title: {
      color: COLORS.white,
      fontSize: 22,
      fontWeight: 'bold',
      textAlign: 'center'
  },
  // Mascot & Speech
  mascotContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40
  },
  speechBubble: {
    backgroundColor: COLORS.background,
    borderWidth: 2,
    borderColor: COLORS.cardBorder,
    borderRadius: 12,
    padding: 16,
    marginBottom: 10
  },
  speechText: {
    color: COLORS.white,
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '600'
  },
  speechTail: {
    position: 'absolute',
    width: 14,
    height: 14,
    backgroundColor: COLORS.background,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    borderColor: COLORS.cardBorder,
    transform: [{ rotate: '45deg' }],
    bottom: -8,
    left: '50%',
    marginLeft: -7
  },
  // Selection
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 100
  },
  optionsContainer: {
      gap: 12
  },
  selectionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.background,
    borderWidth: 2,
    borderColor: COLORS.cardBorder,
    borderRadius: 16,
    padding: 16,
    minHeight: 64,
    marginBottom: 0
  },
  selectionCardSelected: {
    borderColor: COLORS.secondary,
    backgroundColor: '#1CB0F615'
  },
  selectionText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1
  },
  radioCircle: {
      width: 24,
      height: 24,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: COLORS.cardBorder,
      justifyContent: 'center',
      alignItems: 'center'
  },
  radioUnselected: {
      borderColor: COLORS.darkGray
  },
  radioSelected: {
      borderColor: COLORS.secondary,
      backgroundColor: COLORS.secondary
  },
  // Footer / Buttons
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: COLORS.background,
    borderTopWidth: 2,
    borderTopColor: COLORS.cardBorder
  },
  buttonContainer: {
    height: 50,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 4,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1
  },
  // Loading
  loadingTitle: {
      color: COLORS.white,
      fontSize: 20,
      fontWeight: 'bold',
      textAlign: 'center',
      marginBottom: 10
  },
  loadingSubtitle: {
      color: COLORS.gray,
      fontSize: 16,
      textAlign: 'center',
      paddingHorizontal: 40
  },
  // Home Top Bar
  topBar: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderBottomWidth: 2,
      borderBottomColor: COLORS.cardBorder,
      backgroundColor: COLORS.background
  },
  flagButton: {
      padding: 4
  },
  statContainer: {
      flexDirection: 'row',
      alignItems: 'center'
  },
  statText: {
      fontSize: 15,
      fontWeight: 'bold'
  },
  unitHeader: {
      backgroundColor: COLORS.primary,
      margin: 16,
      padding: 16,
      borderRadius: 12,
      borderBottomWidth: 4,
      borderColor: COLORS.primaryDark,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center'
  },
  unitSectionText: {
      color: '#FFFFFFAA',
      fontWeight: '800',
      fontSize: 12,
      textTransform: 'uppercase',
      marginBottom: 4
  },
  unitTitleText: {
      color: COLORS.white,
      fontSize: 18,
      fontWeight: 'bold'
  },
  guideButton: {
      width: 44,
      height: 44,
      borderRadius: 12,
      backgroundColor: 'rgba(0,0,0,0.1)',
      justifyContent: 'center',
      alignItems: 'center'
  },
  // Path
  pathScroll: {
      paddingBottom: 100,
      alignItems: 'center'
  },
  pathWrapper: {
      marginVertical: 20
  },
  nodeRow: {
      height: 90,
      justifyContent: 'center',
      alignItems: 'center',
      width: width,
      maxWidth: 500,
  },
  circleNode: {
      width: 72,
      height: 72,
      borderRadius: 36,
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 10
  },
  nodeDepth: {
      position: 'absolute',
      width: 72,
      height: 72,
      borderRadius: 36,
      top: 6, // creates the 3d offset
      zIndex: 5
  },
  startTooltip: {
      position: 'absolute',
      top: -45,
      backgroundColor: COLORS.white,
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: '#E5E5E5'
  },
  startTooltipText: {
      color: COLORS.primary,
      fontWeight: 'bold',
      fontSize: 14
  },
  tooltipArrow: {
      position: 'absolute',
      bottom: -6,
      left: '50%',
      marginLeft: -6,
      width: 12,
      height: 12,
      backgroundColor: COLORS.white,
      transform: [{rotate: '45deg'}],
      borderBottomWidth: 2,
      borderRightWidth: 2,
      borderColor: '#E5E5E5'
  },
  // Bottom Nav
  bottomNav: {
      height: 80,
      flexDirection: 'row',
      backgroundColor: COLORS.background,
      borderTopWidth: 2,
      borderTopColor: COLORS.cardBorder,
      justifyContent: 'space-around',
      alignItems: 'center',
      paddingBottom: 10
  },
  navItem: {
      padding: 10
  },
  // Profile
  profileHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
      borderBottomWidth: 2,
      borderColor: COLORS.cardBorder
  },
  screenTitle: {
      color: COLORS.gray,
      fontSize: 18,
      fontWeight: 'bold'
  },
  profileCard: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 20
  },
  profileName: {
      fontSize: 26,
      fontWeight: 'bold',
      color: COLORS.white
  },
  profileUsername: {
      color: COLORS.gray,
      fontSize: 15,
      marginBottom: 8
  },
  profileJoin: {
      color: COLORS.darkGray,
      fontSize: 14,
      marginBottom: 16
  },
  followStats: {
      flexDirection: 'row'
  },
  followLabel: {
      color: COLORS.gray,
      fontSize: 14
  },
  followCount: {
      color: COLORS.white,
      fontWeight: 'bold',
      fontSize: 16
  },
  avatarContainer: {
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: COLORS.purple,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 2,
      borderColor: COLORS.background
  },
  actionRow: {
      flexDirection: 'row',
      marginBottom: 24
  },
  actionButton: {
      height: 45,
      borderRadius: 14,
      justifyContent: 'center',
      alignItems: 'center',
      borderBottomWidth: 4
  },
  actionButtonText: {
      color: COLORS.background,
      fontWeight: 'bold',
      fontSize: 14,
      letterSpacing: 0.5
  },
  divider: {
      height: 2,
      backgroundColor: COLORS.cardBorder,
      marginBottom: 24
  },
  sectionHeader: {
      fontSize: 20,
      fontWeight: 'bold',
      color: COLORS.white,
      marginBottom: 16
  },
  statsRow: {
      flexDirection: 'row',
      gap: 12
  },
  statCard: {
      flex: 1,
      borderWidth: 2,
      borderColor: COLORS.cardBorder,
      borderRadius: 16,
      padding: 12,
  },
  statVal: {
      color: COLORS.white,
      fontSize: 18,
      fontWeight: 'bold',
      marginTop: 4
  },
  statLbl: {
      color: COLORS.gray,
      fontSize: 13
  },
  badgeItem: {
      alignItems: 'center',
      marginRight: 20
  },
  badgeCircle: {
      width: 70,
      height: 70,
      borderRadius: 35,
      backgroundColor: COLORS.highlight,
      marginBottom: 8
  },
  badgeText: {
      color: COLORS.white,
      fontWeight: 'bold'
  }
});
