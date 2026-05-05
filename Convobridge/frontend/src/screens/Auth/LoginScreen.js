/*import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image
} from 'react-native';

import { Ionicons, FontAwesome, AntDesign } from '@expo/vector-icons';


export default function LoginScreen({ navigation }) {

  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <View style={styles.container}>

      <Image
  source={require('../../../assets/c.png')}
  style={styles.logo}
/>


      <Text style={styles.heading}>Welcome Back</Text>
      <Text style={styles.subHeading}>Login to continue</Text>

      
      <View style={styles.inputBox}>
        <Ionicons name="mail-outline" size={22} color="gray" />
        <TextInput
          placeholder="Email Address"
          style={styles.input}
        />
      </View>

    
      <View style={styles.inputBox}>
        <Ionicons name="lock-closed-outline" size={22} color="gray" />

        <TextInput
          placeholder="Password"
          secureTextEntry={!passwordVisible}
          style={styles.input}
        />

        <TouchableOpacity
          onPress={() => setPasswordVisible(!passwordVisible)}
        >
          <Ionicons
            name={passwordVisible ? "eye-outline" : "eye-off-outline"}
            size={22}
            color="green"
          />
        </TouchableOpacity>
      </View>

    
      <TouchableOpacity>
        <Text style={styles.forgot}>Forgot Password?</Text>
      </TouchableOpacity>

      
      <TouchableOpacity style={styles.loginBtn}>
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>

      <Text style={styles.or}>──────── OR LOGIN WITH ────────</Text>

      <View style={styles.socialRow}>
        <TouchableOpacity style={styles.socialBtn}>
          <AntDesign name="google" size={24} color="red" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialBtn}>
          <FontAwesome name="facebook" size={24} color="#1877f2" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialBtn}>
          <FontAwesome name="apple" size={24} color="black" />
        </TouchableOpacity>
      </View>

      
      <View style={styles.signupRow}>
        <Text style={{ color: 'gray' }}>
          Don't have an account?
        </Text>

        <TouchableOpacity>
          <Text style={styles.signup}> Sign Up</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f7f7f7',
    paddingHorizontal: 25,
    justifyContent: 'center',
  },

  logo: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: 20,
  },

  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  subHeading: {
    textAlign: 'center',
    color: 'gray',
    marginBottom: 30,
  },

  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,

    // Android shadow
    elevation: 3,

    // iOS shadow
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },

  input: {
    flex: 1,
    marginLeft: 10,
  },

  forgot: {
    color: '#3a9d23',
    textAlign: 'right',
    marginBottom: 20,
    fontWeight: 'bold',
  },

  loginBtn: {
    backgroundColor: '#3a9d23',
    padding: 18,
    borderRadius: 14,
    alignItems: 'center',
    elevation: 4,
  },

  loginText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  or: {
    textAlign: 'center',
    color: 'gray',
    marginVertical: 25,
  },

  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },

  socialBtn: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 50,
    elevation: 3,
  },

  signupRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25,
  },

  signup: {
    color: '#3a9d23',
    fontWeight: 'bold',
  },

});*/

/*import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image
} from 'react-native';

import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

export default function LoginScreen({ navigation }) {

  const [secureText, setSecureText] = useState(true);
  const [remember, setRemember] = useState(false);

  return (
    <View style={styles.container}>

      
      <Image
        source={require('../../../assets/convobridge.png')}
        style={styles.logo}
      />

      <Text style={styles.title}>Welcome Back</Text>
      <Text style={styles.subtitle}>Login to continue</Text>
      <View style={styles.inputContainer}>
        <Feather name="mail" size={20} color="#9e9e9e" />

        <TextInput
          placeholder="Email Address"
          placeholderTextColor="#9e9e9e"
          style={styles.input}
        />
      </View>

      
      <View style={styles.inputContainer}>
        <Feather name="lock" size={20} color="#9e9e9e" />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#9e9e9e"
          secureTextEntry={secureText}
          style={styles.input}
        />

        <TouchableOpacity onPress={() => setSecureText(!secureText)}>
          <Feather
            name={secureText ? "eye" : "eye-off"}
            size={20}
            color="#39A935"
          />
        </TouchableOpacity>
      </View>

      
      <View style={styles.row}>

        <TouchableOpacity
          style={styles.remember}
          onPress={() => setRemember(!remember)}
        >
          <View style={[styles.checkbox, remember && styles.checkedBox]}>
            {remember && (
              <Feather name="check" size={14} color="#fff" />
            )}
          </View>

          <Text style={{color:'#555'}}>Remember me</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.forgot}>Forgot Password?</Text>
        </TouchableOpacity>

      </View>

      
      <TouchableOpacity style={styles.loginBtn}>
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>

      
      <View style={styles.dividerRow}>
        <View style={styles.line}/>
        <Text style={styles.or}>OR LOGIN WITH</Text>
        <View style={styles.line}/>
      </View>

      <View style={styles.socialRow}>

        <TouchableOpacity style={styles.socialBtn}>
          <FontAwesome name="google" size={24} color="#DB4437" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialBtn}>
          <FontAwesome name="facebook" size={24} color="#4267B2" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialBtn}>
          <FontAwesome name="apple" size={26} color="#000" />
        </TouchableOpacity>

      </View>

    
      <View style={styles.signupRow}>
        <Text style={{color:'#666'}}>Don't have an account? </Text>
        <TouchableOpacity
  onPress={() => navigation.navigate('Signup')}
>
  <Text style={styles.signup}>Sign Up</Text>
</TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:'#fff',
    alignItems:'center',
    paddingHorizontal:25,
    justifyContent:'center'
  },

  logo:{
    width:85,
    height:85,
    marginBottom:10,
    resizeMode:'contain'
  },

  title:{
    fontSize:28,
    fontWeight:'bold',
    color:'#222'
  },

  subtitle:{
    color:'#777',
    marginBottom:25,
    fontSize:16
  },

  inputContainer:{
    flexDirection:'row',
    alignItems:'center',
    width:'100%',
    backgroundColor:'#f3f3f3',
    borderRadius:14,
    paddingHorizontal:15,
    height:55,
    marginBottom:15,

    // premium shadow
    shadowColor:'#000',
    shadowOpacity:0.05,
    shadowRadius:5,
    shadowOffset:{width:0,height:3},
    elevation:2
  },

  input:{
    flex:1,
    marginLeft:10,
    color:'#333'
  },

  row:{
    width:'100%',
    flexDirection:'row',
    justifyContent:'space-between',
    marginBottom:22
  },

  remember:{
    flexDirection:'row',
    alignItems:'center'
  },

  checkbox:{
    width:20,
    height:20,
    borderWidth:2,
    borderColor:'#39A935',
    marginRight:8,
    borderRadius:5,
    justifyContent:'center',
    alignItems:'center'
  },

  checkedBox:{
    backgroundColor:'#39A935'
  },

  forgot:{
    color:'#39A935',
    fontWeight:'600'
  },

  loginBtn:{
    width:'100%',
    height:56,
    backgroundColor:'#39A935',
    borderRadius:14,
    justifyContent:'center',
    alignItems:'center',

    shadowColor:'#39A935',
    shadowOpacity:0.4,
    shadowRadius:8,
    shadowOffset:{width:0,height:4},
    elevation:5,

    marginBottom:25
  },

  loginText:{
    color:'#fff',
    fontSize:18,
    fontWeight:'bold'
  },

  dividerRow:{
    flexDirection:'row',
    alignItems:'center',
    width:'100%',
    marginBottom:20
  },

  line:{
    flex:1,
    height:1,
    backgroundColor:'#e0e0e0'
  },

  or:{
    marginHorizontal:10,
    color:'#999',
    fontSize:12,
    fontWeight:'600'
  },

  socialRow:{
    flexDirection:'row',
    justifyContent:'space-between',
    width:'65%',
    marginBottom:30
  },

  socialBtn:{
    width:60,
    height:60,
    backgroundColor:'#fff',
    justifyContent:'center',
    alignItems:'center',
    borderRadius:50,

    shadowColor:'#000',
    shadowOpacity:0.1,
    shadowRadius:6,
    shadowOffset:{width:0,height:3},
    elevation:4
  },

  signupRow:{
    flexDirection:'row'
  },

  signup:{
    color:'#39A935',
    fontWeight:'bold'
  }

});*/


/*import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image
} from 'react-native';

import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

export default function LoginScreen({ navigation }) {

  const [secureText, setSecureText] = useState(true);
  const [remember, setRemember] = useState(false);

  return (
    <View style={styles.container}>

      
      <Image
        source={require('../../../assets/c.png')}
        style={styles.logo}
      />

      <Text style={styles.title}>Welcome Back</Text>
      <Text style={styles.subtitle}>Login to continue</Text>

      
      <View style={styles.inputContainer}>
        <Feather name="mail" size={20} color="#9e9e9e" />

        <TextInput
          placeholder="Email Address"
          placeholderTextColor="#9e9e9e"
          style={styles.input}
        />
      </View>

      
      <View style={styles.inputContainer}>
        <Feather name="lock" size={20} color="#9e9e9e" />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#9e9e9e"
          secureTextEntry={secureText}
          style={styles.input}
        />

        <TouchableOpacity onPress={() => setSecureText(!secureText)}>
          <Feather
            name={secureText ? "eye" : "eye-off"}
            size={20}
            color="#39A935"
          />
        </TouchableOpacity>
      </View>

      
      <View style={styles.row}>

        <TouchableOpacity
          style={styles.remember}
          onPress={() => setRemember(!remember)}
        >
          <View style={[styles.checkbox, remember && styles.checkedBox]}>
            {remember && (
              <Feather name="check" size={14} color="#fff" />
            )}
          </View>

          <Text style={{color:'#555'}}>Remember me</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.forgot}>Forgot Password?</Text>
        </TouchableOpacity>

  
       

      </View>
      <TouchableOpacity
  style={styles.loginBtn}
  onPress={() => {
    console.log('Login button pressed');
    navigation.replace('Home');
  }}
>
  <Text style={styles.loginText}>Login</Text>
</TouchableOpacity>


      
      <View style={styles.dividerRow}>
        <View style={styles.line}/>
        <Text style={styles.or}>OR LOGIN WITH</Text>
        <View style={styles.line}/>
      </View>

      
      <View style={styles.socialRow}>

        <TouchableOpacity style={styles.socialBtn}>
          <FontAwesome name="google" size={24} color="#DB4437" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialBtn}>
          <FontAwesome name="facebook" size={24} color="#4267B2" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialBtn}>
          <FontAwesome name="apple" size={26} color="#000" />
        </TouchableOpacity>

      </View>

      
      <View style={styles.signupRow}>
        <Text style={{color:'#666'}}>Don't have an account? </Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('Signup')}
        >
          <Text style={styles.signup}>Sign Up</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:'#fff',
    alignItems:'center',
    paddingHorizontal:25,
    justifyContent:'center'
  },

  logo:{
    width:0.85,
    height:0.30,
    marginBottom:10,
    resizeMode:'contain'
  },

  title:{
    fontSize:28,
    fontWeight:'bold',
    color:'#222'
  },

  subtitle:{
    color:'#777',
    marginBottom:25,
    fontSize:16
  },

  inputContainer:{
    flexDirection:'row',
    alignItems:'center',
    width:'100%',
    backgroundColor:'#fff', // changed from #f3f3f3 to white
    borderRadius:14,
    paddingHorizontal:15,
    height:55,
    marginBottom:15,

    // premium shadow
    shadowColor:'#000',
    shadowOpacity:0.05,
    shadowRadius:5,
    shadowOffset:{width:0,height:3},
    elevation:2
  },

  input:{
    flex:1,
    marginLeft:10,
    color:'#333'
  },

  row:{
    width:'100%',
    flexDirection:'row',
    justifyContent:'space-between',
    marginBottom:22
  },

  remember:{
    flexDirection:'row',
    alignItems:'center'
  },

  checkbox:{
    width:20,
    height:20,
    borderWidth:2,
    borderColor:'#39A935',
    marginRight:8,
    borderRadius:5,
    justifyContent:'center',
    alignItems:'center'
  },

  checkedBox:{
    backgroundColor:'#39A935'
  },

  forgot:{
    color:'#39A935',
    fontWeight:'600'
  },

  loginBtn:{
    width:'100%',
    height:56,
    backgroundColor:'#39A935',
    borderRadius:14,
    justifyContent:'center',
    alignItems:'center',

    shadowColor:'#39A935',
    shadowOpacity:0.4,
    shadowRadius:8,
    shadowOffset:{width:0,height:4},
    elevation:5,

    marginBottom:25
  },

  loginText:{
    color:'#fff',
    fontSize:18,
    fontWeight:'bold'
  },

  dividerRow:{
    flexDirection:'row',
    alignItems:'center',
    width:'100%',
    marginBottom:20
  },

  line:{
    flex:1,
    height:1,
    backgroundColor:'#e0e0e0'
  },

  or:{
    marginHorizontal:10,
    color:'#999',
    fontSize:12,
    fontWeight:'600'
  },

  socialRow:{
    flexDirection:'row',
    justifyContent:'space-between',
    width:'65%',
    marginBottom:30
  },

  socialBtn:{
    width:60,
    height:60,
    backgroundColor:'#fff',
    justifyContent:'center',
    alignItems:'center',
    borderRadius:50,

    shadowColor:'#000',
    shadowOpacity:0.1,
    shadowRadius:6,
    shadowOffset:{width:0,height:3},
    elevation:4
  },

  signupRow:{
    flexDirection:'row'
  },

  signup:{
    color:'#39A935',
    fontWeight:'bold'
  }

});*/


/*import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  StatusBar
} from 'react-native';


import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { auth } from '../../config/firebase';



export default function LoginScreen({ navigation }) {

  const [secureText, setSecureText] = useState(true);
  const [remember, setRemember] = useState(false);

  return (
    <View style={styles.container}>

      <StatusBar backgroundColor="#39A935" barStyle="light-content"/>

      
      <Image
        source={require('../../../assets/c.png')}
        style={styles.logo}
      />

      <Text style={styles.title}>Welcome Back</Text>
      <Text style={styles.subtitle}>Login to continue to ConvoBridge</Text>


    
      <View style={styles.inputContainer}>
        <Feather name="mail" size={20} color="#39A935" />

        <TextInput
          placeholder="Email Address"
          placeholderTextColor="#999"
          style={styles.input}
        />
      </View>


      
      <View style={styles.inputContainer}>
        <Feather name="lock" size={20} color="#39A935" />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#999"
          secureTextEntry={secureText}
          style={styles.input}
        />

        <TouchableOpacity onPress={() => setSecureText(!secureText)}>
          <Feather
            name={secureText ? "eye" : "eye-off"}
            size={20}
            color="#39A935"
          />
        </TouchableOpacity>
      </View>


    
      <View style={styles.row}>

        <TouchableOpacity
          style={styles.remember}
          onPress={() => setRemember(!remember)}
        >
          <View style={[styles.checkbox, remember && styles.checkedBox]}>
            {remember && <Feather name="check" size={14} color="#fff"/>}
          </View>

          <Text style={{color:'#555'}}>Remember me</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.forgot}>Forgot Password?</Text>
        </TouchableOpacity>

      </View>


  
      <TouchableOpacity
        style={styles.loginBtn}
        onPress={() => navigation.replace('Home')}
      >
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>



  
      <View style={styles.dividerRow}>
        <View style={styles.line}/>
        <Text style={styles.or}>OR CONTINUE WITH</Text>
        <View style={styles.line}/>
      </View>



      
      <View style={styles.socialRow}>

        
        <TouchableOpacity style={styles.socialBtn}>
          <FontAwesome name="google" size={26} color="#DB4437"/>
        </TouchableOpacity>

      
        <TouchableOpacity style={styles.socialBtn}>
          <FontAwesome name="facebook" size={26} color="#4267B2"/>
        </TouchableOpacity>

        
        <TouchableOpacity style={styles.socialBtn}>
          <FontAwesome name="apple" size={28} color="#000"/>
        </TouchableOpacity>

      </View>




      <View style={styles.signupRow}>
        <Text style={{color:'#666'}}>Don't have an account? </Text>

        <TouchableOpacity
          onPress={() => navigation.navigate('Signup')}
        >
          <Text style={styles.signup}>Sign Up</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

container:{
  flex:1,
  backgroundColor:'#fff',
  alignItems:'center',
  paddingHorizontal:28,
  justifyContent:'center'
},

logo:{
  width:180,
  height:180,
  resizeMode:'contain',
  marginBottom:10
},

title:{
  fontSize:30,
  fontWeight:'bold',
  color:'#111'
},

subtitle:{
  color:'#777',
  marginBottom:30,
  fontSize:16
},



inputContainer:{
  flexDirection:'row',
  alignItems:'center',
  width:'100%',
  backgroundColor:'#fff',
  borderRadius:16,
  paddingHorizontal:18,
  height:58,
  marginBottom:16,

  borderWidth:1,
  borderColor:'#F0F0F0',

  shadowColor:'#000',
  shadowOpacity:0.04,
  shadowRadius:6,
  shadowOffset:{width:0,height:3},
  elevation:2
},

input:{
  flex:1,
  marginLeft:12,
  color:'#333'
},




row:{
  width:'100%',
  flexDirection:'row',
  justifyContent:'space-between',
  marginBottom:26
},

remember:{
  flexDirection:'row',
  alignItems:'center'
},

checkbox:{
  width:20,
  height:20,
  borderWidth:2,
  borderColor:'#39A935',
  marginRight:8,
  borderRadius:6,
  justifyContent:'center',
  alignItems:'center'
},

checkedBox:{
  backgroundColor:'#39A935'
},

forgot:{
  color:'#39A935',
  fontWeight:'600'
},



loginBtn:{
  width:'100%',
  height:60,
  backgroundColor:'#39A935',
  borderRadius:18,
  justifyContent:'center',
  alignItems:'center',

  shadowColor:'#39A935',
  shadowOpacity:0.45,
  shadowRadius:10,
  shadowOffset:{width:0,height:6},
  elevation:8,

  marginBottom:30
},

loginText:{
  color:'#fff',
  fontSize:18,
  fontWeight:'bold'
},



dividerRow:{
  flexDirection:'row',
  alignItems:'center',
  width:'100%',
  marginBottom:25
},

line:{
  flex:1,
  height:1,
  backgroundColor:'#E5E5E5'
},

or:{
  marginHorizontal:10,
  color:'#999',
  fontSize:12,
  fontWeight:'700'
},




socialRow:{
  flexDirection:'row',
  justifyContent:'space-between',
  width:'70%',
  marginBottom:35
},

socialBtn:{
  width:65,
  height:65,
  borderRadius:50,
  backgroundColor:'#fff',
  justifyContent:'center',
  alignItems:'center',

  shadowColor:'#000',
  shadowOpacity:0.12,
  shadowRadius:10,
  shadowOffset:{width:0,height:4},
  elevation:6
},


signupRow:{
  flexDirection:'row'
},

signup:{
  color:'#39A935',
  fontWeight:'bold'
}

});*/


import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  StatusBar,
  Alert
} from 'react-native';

import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../config/firebase';

export default function LoginScreen({ navigation }) {

  const [secureText, setSecureText] = useState(true);
  const [remember, setRemember] = useState(false);

  // ⭐ STATES
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // ⭐ LOGIN FUNCTION
  const handleLogin = async () => {

    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      Alert.alert('Success', 'Login successful ✅');

      navigation.replace('Home');

    } catch (error) {
      Alert.alert('Login Error', error.message);
    }
  };

  return (
    <View style={styles.container}>

      <StatusBar backgroundColor="#39A935" barStyle="light-content"/>

      <Image
        source={require('../../../assets/c.png')}
        style={styles.logo}
      />

      <Text style={styles.title}>Welcome Back</Text>
      <Text style={styles.subtitle}>Login to continue to ConvoBridge</Text>

      {/* EMAIL */}
      <View style={styles.inputContainer}>
        <Feather name="mail" size={20} color="#39A935" />

        <TextInput
          placeholder="Email Address"
          placeholderTextColor="#999"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />
      </View>

      {/* PASSWORD */}
      <View style={styles.inputContainer}>
        <Feather name="lock" size={20} color="#39A935" />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#999"
          secureTextEntry={secureText}
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity onPress={() => setSecureText(!secureText)}>
          <Feather
            name={secureText ? "eye" : "eye-off"}
            size={20}
            color="#39A935"
          />
        </TouchableOpacity>
      </View>

      {/* REMEMBER + FORGOT */}
      <View style={styles.row}>

        <TouchableOpacity
          style={styles.remember}
          onPress={() => setRemember(!remember)}
        >
          <View style={[styles.checkbox, remember && styles.checkedBox]}>
            {remember && <Feather name="check" size={14} color="#fff"/>}
          </View>

          <Text style={{color:'#555'}}>Remember me</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.forgot}>Forgot Password?</Text>
        </TouchableOpacity>

      </View>

      {/* LOGIN BUTTON */}
      <TouchableOpacity
        style={styles.loginBtn}
        onPress={handleLogin}
      >
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>

      {/* DIVIDER */}
      <View style={styles.dividerRow}>
        <View style={styles.line}/>
        <Text style={styles.or}>OR CONTINUE WITH</Text>
        <View style={styles.line}/>
      </View>

      {/* SOCIAL */}
      <View style={styles.socialRow}>

        <TouchableOpacity style={styles.socialBtn}>
          <FontAwesome name="google" size={26} color="#DB4437"/>
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialBtn}>
          <FontAwesome name="facebook" size={26} color="#4267B2"/>
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialBtn}>
          <FontAwesome name="apple" size={28} color="#000"/>
        </TouchableOpacity>

      </View>

      {/* SIGNUP */}
      <View style={styles.signupRow}>
        <Text style={{color:'#666'}}>Don't have an account? </Text>

        <TouchableOpacity
          onPress={() => navigation.navigate('Signup')}
        >
          <Text style={styles.signup}>Sign Up</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}
const styles = StyleSheet.create({

container:{
  flex:1,
  backgroundColor:'#fff',
  alignItems:'center',
  paddingHorizontal:28,
  justifyContent:'center'
},

logo:{
  width:180,
  height:180,
  resizeMode:'contain',
  marginBottom:10
},

title:{
  fontSize:30,
  fontWeight:'bold',
  color:'#111'
},

subtitle:{
  color:'#777',
  marginBottom:30,
  fontSize:16
},



inputContainer:{
  flexDirection:'row',
  alignItems:'center',
  width:'100%',
  backgroundColor:'#fff',
  borderRadius:16,
  paddingHorizontal:18,
  height:58,
  marginBottom:16,

  borderWidth:1,
  borderColor:'#F0F0F0',

  shadowColor:'#000',
  shadowOpacity:0.04,
  shadowRadius:6,
  shadowOffset:{width:0,height:3},
  elevation:2
},

input:{
  flex:1,
  marginLeft:12,
  color:'#333'
},




row:{
  width:'100%',
  flexDirection:'row',
  justifyContent:'space-between',
  marginBottom:26
},

remember:{
  flexDirection:'row',
  alignItems:'center'
},

checkbox:{
  width:20,
  height:20,
  borderWidth:2,
  borderColor:'#39A935',
  marginRight:8,
  borderRadius:6,
  justifyContent:'center',
  alignItems:'center'
},

checkedBox:{
  backgroundColor:'#39A935'
},

forgot:{
  color:'#39A935',
  fontWeight:'600'
},



loginBtn:{
  width:'100%',
  height:60,
  backgroundColor:'#39A935',
  borderRadius:18,
  justifyContent:'center',
  alignItems:'center',

  shadowColor:'#39A935',
  shadowOpacity:0.45,
  shadowRadius:10,
  shadowOffset:{width:0,height:6},
  elevation:8,

  marginBottom:30
},

loginText:{
  color:'#fff',
  fontSize:18,
  fontWeight:'bold'
},



dividerRow:{
  flexDirection:'row',
  alignItems:'center',
  width:'100%',
  marginBottom:25
},

line:{
  flex:1,
  height:1,
  backgroundColor:'#E5E5E5'
},

or:{
  marginHorizontal:10,
  color:'#999',
  fontSize:12,
  fontWeight:'700'
},




socialRow:{
  flexDirection:'row',
  justifyContent:'space-between',
  width:'70%',
  marginBottom:35
},

socialBtn:{
  width:65,
  height:65,
  borderRadius:50,
  backgroundColor:'#fff',
  justifyContent:'center',
  alignItems:'center',

  shadowColor:'#000',
  shadowOpacity:0.12,
  shadowRadius:10,
  shadowOffset:{width:0,height:4},
  elevation:6
},


signupRow:{
  flexDirection:'row'
},

signup:{
  color:'#39A935',
  fontWeight:'bold'
}

});


