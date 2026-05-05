/*import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  StatusBar,
  SafeAreaView
} from 'react-native';

import Feather from 'react-native-vector-icons/Feather';
import { auth } from '../../config/firebase';



export default function SignupScreen({ navigation }) {

  const [secure1, setSecure1] = useState(true);
  const [secure2, setSecure2] = useState(true);
  const [agree, setAgree] = useState(false);

  const InputField = ({ icon, placeholder, secure, toggleSecure }) => (
    <View style={styles.inputBox}>

      <Feather name={icon} size={20} color="#9e9e9e" />

      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#9e9e9e"
        secureTextEntry={secure}
        style={styles.input}
      />

      {toggleSecure && (
        <TouchableOpacity onPress={toggleSecure}>
          <Feather
            name={secure ? "eye" : "eye-off"}
            size={20}
            color="#9e9e9e"
          />
        </TouchableOpacity>
      )}

    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#3BA935" barStyle="light-content"/>

      
      <View style={styles.header}>

        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Feather name="arrow-left" size={26} color="#fff"/>
        </TouchableOpacity>

        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>
          Sign up to continue to ConvoBridge
        </Text>

      </View>

      
      <View style={styles.body}>

        <InputField icon="user" placeholder="Full Name" />
        <InputField icon="mail" placeholder="Email" />
        <InputField icon="phone" placeholder="Phone" />

        <InputField
          icon="lock"
          placeholder="Password"
          secure={secure1}
          toggleSecure={() => setSecure1(!secure1)}
        />

        <InputField
          icon="lock"
          placeholder="Confirm Password"
          secure={secure2}
          toggleSecure={() => setSecure2(!secure2)}
        />

    
        <TouchableOpacity
          style={styles.checkboxRow}
          onPress={() => setAgree(!agree)}
        >
          <View style={[styles.checkbox, agree && styles.checked]}>
            {agree && <Feather name="check" size={14} color="#fff"/>}
          </View>

          <Text style={{color:'#555'}}>
            I agree to the{' '}
            <Text style={styles.greenText}>
              Terms & Privacy Policy
            </Text>
          </Text>
        </TouchableOpacity>

    
        <TouchableOpacity style={styles.btn}>
          <Text style={styles.btnText}>Create Account</Text>
        </TouchableOpacity>

    
        <View style={styles.loginRow}>
          <Text style={{color:'#777'}}>
            Already have an account?
          </Text>

          <TouchableOpacity onPress={()=>navigation.navigate('Login')}>
            <Text style={styles.greenText}> Login</Text>
          </TouchableOpacity>
        </View>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:'#ffffff'
  },

  header:{
    backgroundColor:'#3BA935',
    paddingHorizontal:25,
    paddingTop:10,
    paddingBottom:35,
    borderBottomLeftRadius:30,
    borderBottomRightRadius:30
  },

  backBtn:{
    marginBottom:20
  },

  title:{
    fontSize:32,
    color:'#fff',
    fontWeight:'bold'
  },

  subtitle:{
    color:'#e6f5e6',
    fontSize:16,
    marginTop:8
  },

  body:{
    flex:1,
    backgroundColor:'#fff',
    padding:25,
    marginTop:-10
  },

  // ✅ ONLY CHANGE IS HERE
  inputBox:{
    flexDirection:'row',
    alignItems:'center',
    backgroundColor:'#ffffff', // PURE WHITE
    borderRadius:16,
    height:58,
    paddingHorizontal:15,
    marginBottom:15,

    borderWidth:1,
    borderColor:'#e5e5e5' // soft border so white is visible
  },

  input:{
    flex:1,
    marginLeft:10,
    color:'#333'
  },

  checkboxRow:{
    flexDirection:'row',
    alignItems:'center',
    marginTop:5,
    marginBottom:25
  },

  checkbox:{
    width:20,
    height:20,
    borderWidth:2,
    borderColor:'#3BA935',
    borderRadius:5,
    marginRight:10,
    justifyContent:'center',
    alignItems:'center'
  },

  checked:{
    backgroundColor:'#3BA935'
  },

  btn:{
    height:60,
    backgroundColor:'#3BA935',
    borderRadius:18,
    justifyContent:'center',
    alignItems:'center',
    elevation:6
  },

  btnText:{
    color:'#fff',
    fontSize:18,
    fontWeight:'bold'
  },

  loginRow:{
    flexDirection:'row',
    justifyContent:'center',
    marginTop:25
  },

  greenText:{
    color:'#3BA935',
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
  StatusBar,
  SafeAreaView
} from 'react-native';

import Feather from 'react-native-vector-icons/Feather';

import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../config/firebase';

export default function SignupScreen({ navigation }) {

  const [secure1, setSecure1] = useState(true);
  const [secure2, setSecure2] = useState(true);
  const [agree, setAgree] = useState(false);

  // ⭐ STATES FOR INPUTS
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // ⭐ FIREBASE SIGNUP FUNCTION
  const handleSignup = async () => {

    if (!email || !password || !confirmPassword) {
      alert('Please fill all fields');
      return;
    }

    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    if (!agree) {
      alert('Please accept Terms & Policy');
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert('Account created successfully ✅');

      navigation.replace('Home');

    } catch (error) {
      alert(error.message);
    }
  };

  // ⭐ INPUT COMPONENT
  const InputField = ({
    icon,
    placeholder,
    value,
    onChangeText,
    secure,
    toggleSecure
  }) => (
    <View style={styles.inputBox}>

      <Feather name={icon} size={20} color="#9e9e9e" />

      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#9e9e9e"
        secureTextEntry={secure}
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
      />

      {toggleSecure && (
        <TouchableOpacity onPress={toggleSecure}>
          <Feather
            name={secure ? "eye" : "eye-off"}
            size={20}
            color="#9e9e9e"
          />
        </TouchableOpacity>
      )}

    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#3BA935" barStyle="light-content"/>

      <View style={styles.header}>

        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Feather name="arrow-left" size={26} color="#fff"/>
        </TouchableOpacity>

        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>
          Sign up to continue to ConvoBridge
        </Text>

      </View>

      <View style={styles.body}>

        <InputField
          icon="user"
          placeholder="Full Name"
          value={name}
          onChangeText={setName}
        />

        <InputField
          icon="mail"
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
        />

        <InputField
          icon="phone"
          placeholder="Phone"
          value={phone}
          onChangeText={setPhone}
        />

        <InputField
          icon="lock"
          placeholder="Password"
          secure={secure1}
          toggleSecure={() => setSecure1(!secure1)}
          value={password}
          onChangeText={setPassword}
        />

        <InputField
          icon="lock"
          placeholder="Confirm Password"
          secure={secure2}
          toggleSecure={() => setSecure2(!secure2)}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />

        <TouchableOpacity
          style={styles.checkboxRow}
          onPress={() => setAgree(!agree)}
        >
          <View style={[styles.checkbox, agree && styles.checked]}>
            {agree && <Feather name="check" size={14} color="#fff"/>}
          </View>

          <Text style={{color:'#555'}}>
            I agree to the{' '}
            <Text style={styles.greenText}>
              Terms & Privacy Policy
            </Text>
          </Text>
        </TouchableOpacity>

      
        <TouchableOpacity style={styles.btn} onPress={handleSignup}>
          <Text style={styles.btnText}>Create Account</Text>
        </TouchableOpacity>

        <View style={styles.loginRow}>
          <Text style={{color:'#777'}}>
            Already have an account?
          </Text>

          <TouchableOpacity onPress={()=>navigation.navigate('Login')}>
            <Text style={styles.greenText}> Login</Text>
          </TouchableOpacity>
        </View>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#ffffff'
  },

  header:{
    backgroundColor:'#3BA935',
    paddingHorizontal:25,
    paddingTop:10,
    paddingBottom:35,
    borderBottomLeftRadius:30,
    borderBottomRightRadius:30
  },

  backBtn:{
    marginBottom:20
  },

  title:{
    fontSize:32,
    color:'#fff',
    fontWeight:'bold'
  },

  subtitle:{
    color:'#e6f5e6',
    fontSize:16,
    marginTop:8
  },

  body:{
    flex:1,
    backgroundColor:'#fff',
    padding:25,
    marginTop:-10
  },

  inputBox:{
    flexDirection:'row',
    alignItems:'center',
    backgroundColor:'#ffffff',
    borderRadius:16,
    height:58,
    paddingHorizontal:15,
    marginBottom:15,
    borderWidth:1,
    borderColor:'#e5e5e5'
  },

  input:{
    flex:1,
    marginLeft:10,
    color:'#333'
  },

  checkboxRow:{
    flexDirection:'row',
    alignItems:'center',
    marginTop:5,
    marginBottom:25
  },

  checkbox:{
    width:20,
    height:20,
    borderWidth:2,
    borderColor:'#3BA935',
    borderRadius:5,
    marginRight:10,
    justifyContent:'center',
    alignItems:'center'
  },

  checked:{
    backgroundColor:'#3BA935'
  },

  btn:{
    height:60,
    backgroundColor:'#3BA935',
    borderRadius:18,
    justifyContent:'center',
    alignItems:'center',
    elevation:6
  },

  btnText:{
    color:'#fff',
    fontSize:18,
    fontWeight:'bold'
  },

  loginRow:{
    flexDirection:'row',
    justifyContent:'center',
    marginTop:25
  },

  greenText:{
    color:'#3BA935',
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
  StatusBar,
  SafeAreaView
} from 'react-native';

import Feather from 'react-native-vector-icons/Feather';

import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';   // ⭐ NEW
import { auth, db } from '../../config/firebase';   // ⭐ db import

export default function SignupScreen({ navigation }) {

  const [secure1, setSecure1] = useState(true);
  const [secure2, setSecure2] = useState(true);
  const [agree, setAgree] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // 🔥 SIGNUP FUNCTION WITH FIRESTORE
  const handleSignup = async () => {

    if (!name || !email || !phone || !password || !confirmPassword) {
      alert('Please fill all fields');
      return;
    }

    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    if (!agree) {
      alert('Please accept Terms & Policy');
      return;
    }

    try {
      // 🔐 Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = userCredential.user;

      // 🔥 Save extra data in Firestore
      await setDoc(doc(db, "users", user.uid), {
        name: name,
        email: email,
        phone: phone,
        createdAt: new Date()
      });

      alert('Account created successfully ✅');

      navigation.replace('Login');

    } catch (error) {
      alert(error.message);
    }
  };

  const InputField = ({
    icon,
    placeholder,
    value,
    onChangeText,
    secure,
    toggleSecure
  }) => (
    <View style={styles.inputBox}>

      <Feather name={icon} size={20} color="#9e9e9e" />

      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#9e9e9e"
        secureTextEntry={secure}
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
      />

      {toggleSecure && (
        <TouchableOpacity onPress={toggleSecure}>
          <Feather
            name={secure ? "eye" : "eye-off"}
            size={20}
            color="#9e9e9e"
          />
        </TouchableOpacity>
      )}

    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#3BA935" barStyle="light-content"/>

      <View style={styles.header}>

        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Feather name="arrow-left" size={26} color="#fff"/>
        </TouchableOpacity>

        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>
          Sign up to continue to ConvoBridge
        </Text>

      </View>

      <View style={styles.body}>

        <InputField
          icon="user"
          placeholder="Full Name"
          value={name}
          onChangeText={setName}
        />

        <InputField
          icon="mail"
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
        />

        <InputField
          icon="phone"
          placeholder="Phone"
          value={phone}
          onChangeText={setPhone}
        />

        <InputField
          icon="lock"
          placeholder="Password"
          secure={secure1}
          toggleSecure={() => setSecure1(!secure1)}
          value={password}
          onChangeText={setPassword}
        />

        <InputField
          icon="lock"
          placeholder="Confirm Password"
          secure={secure2}
          toggleSecure={() => setSecure2(!secure2)}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />

        <TouchableOpacity
          style={styles.checkboxRow}
          onPress={() => setAgree(!agree)}
        >
          <View style={[styles.checkbox, agree && styles.checked]}>
            {agree && <Feather name="check" size={14} color="#fff"/>}
          </View>

          <Text style={{color:'#555'}}>
            I agree to the{' '}
            <Text style={styles.greenText}>
              Terms & Privacy Policy
            </Text>
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btn} onPress={handleSignup}>
          <Text style={styles.btnText}>Create Account</Text>
        </TouchableOpacity>

        <View style={styles.loginRow}>
          <Text style={{color:'#777'}}>
            Already have an account?
          </Text>

          <TouchableOpacity onPress={()=>navigation.navigate('Login')}>
            <Text style={styles.greenText}> Login</Text>
          </TouchableOpacity>
        </View>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, backgroundColor:'#ffffff' },

  header:{
    backgroundColor:'#3BA935',
    paddingHorizontal:25,
    paddingTop:10,
    paddingBottom:35,
    borderBottomLeftRadius:30,
    borderBottomRightRadius:30
  },

  backBtn:{ marginBottom:20 },

  title:{ fontSize:32, color:'#fff', fontWeight:'bold' },

  subtitle:{ color:'#e6f5e6', fontSize:16, marginTop:8 },

  body:{
    flex:1,
    backgroundColor:'#fff',
    padding:25,
    marginTop:-10
  },

  inputBox:{
    flexDirection:'row',
    alignItems:'center',
    backgroundColor:'#ffffff',
    borderRadius:16,
    height:58,
    paddingHorizontal:15,
    marginBottom:15,
    borderWidth:1,
    borderColor:'#e5e5e5'
  },

  input:{ flex:1, marginLeft:10, color:'#333' },

  checkboxRow:{
    flexDirection:'row',
    alignItems:'center',
    marginTop:5,
    marginBottom:25
  },

  checkbox:{
    width:20,
    height:20,
    borderWidth:2,
    borderColor:'#3BA935',
    borderRadius:5,
    marginRight:10,
    justifyContent:'center',
    alignItems:'center'
  },

  checked:{ backgroundColor:'#3BA935' },

  btn:{
    height:60,
    backgroundColor:'#3BA935',
    borderRadius:18,
    justifyContent:'center',
    alignItems:'center',
    elevation:6
  },

  btnText:{ color:'#fff', fontSize:18, fontWeight:'bold' },

  loginRow:{
    flexDirection:'row',
    justifyContent:'center',
    marginTop:25
  },

  greenText:{ color:'#3BA935', fontWeight:'bold' }
});*/


import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  StatusBar,
  SafeAreaView
} from 'react-native';

import Feather from 'react-native-vector-icons/Feather';

import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../../config/firebase';

export default function SignupScreen({ navigation }) {

  const [secure1, setSecure1] = useState(true);
  const [secure2, setSecure2] = useState(true);
  const [agree, setAgree] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // 🔥 SIGNUP FUNCTION
  const handleSignup = async () => {

    if (!name || !email || !phone || !password || !confirmPassword) {
      alert('Please fill all fields');
      return;
    }

    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    if (!agree) {
      alert('Please accept Terms & Policy');
      return;
    }

    try {
      // 🔐 Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = userCredential.user;

      // 🔥 SAVE USER DATA IN FIRESTORE (WITH DEFAULT LANGUAGE)
      await setDoc(doc(db, "users", user.uid), {
        name: name,
        email: email,
        phone: phone,
        preferredLanguage: "English",   // ⭐ DEFAULT LANGUAGE
        createdAt: new Date()
      });

      alert('Account created successfully ✅');

      // 👉 signup ke baad login screen pe bhej do
      navigation.replace('Login');

    } catch (error) {
      alert(error.message);
    }
  };

  const InputField = ({
    icon,
    placeholder,
    value,
    onChangeText,
    secure,
    toggleSecure
  }) => (
    <View style={styles.inputBox}>

      <Feather name={icon} size={20} color="#9e9e9e" />

      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#9e9e9e"
        secureTextEntry={secure}
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
      />

      {toggleSecure && (
        <TouchableOpacity onPress={toggleSecure}>
          <Feather
            name={secure ? "eye" : "eye-off"}
            size={20}
            color="#9e9e9e"
          />
        </TouchableOpacity>
      )}

    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#3BA935" barStyle="light-content"/>

      <View style={styles.header}>

        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Feather name="arrow-left" size={26} color="#fff"/>
        </TouchableOpacity>

        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>
          Sign up to continue to ConvoBridge
        </Text>

      </View>

      <View style={styles.body}>

        <InputField
          icon="user"
          placeholder="Full Name"
          value={name}
          onChangeText={setName}
        />

        <InputField
          icon="mail"
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
        />

        <InputField
          icon="phone"
          placeholder="Phone"
          value={phone}
          onChangeText={setPhone}
        />

        <InputField
          icon="lock"
          placeholder="Password"
          secure={secure1}
          toggleSecure={() => setSecure1(!secure1)}
          value={password}
          onChangeText={setPassword}
        />

        <InputField
          icon="lock"
          placeholder="Confirm Password"
          secure={secure2}
          toggleSecure={() => setSecure2(!secure2)}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />

        <TouchableOpacity
          style={styles.checkboxRow}
          onPress={() => setAgree(!agree)}
        >
          <View style={[styles.checkbox, agree && styles.checked]}>
            {agree && <Feather name="check" size={14} color="#fff"/>}
          </View>

          <Text style={{color:'#555'}}>
            I agree to the{' '}
            <Text style={styles.greenText}>
              Terms & Privacy Policy
            </Text>
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btn} onPress={handleSignup}>
          <Text style={styles.btnText}>Create Account</Text>
        </TouchableOpacity>

        <View style={styles.loginRow}>
          <Text style={{color:'#777'}}>
            Already have an account?
          </Text>

          <TouchableOpacity onPress={()=>navigation.navigate('Login')}>
            <Text style={styles.greenText}> Login</Text>
          </TouchableOpacity>
        </View>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, backgroundColor:'#ffffff' },

  header:{
    backgroundColor:'#3BA935',
    paddingHorizontal:25,
    paddingTop:10,
    paddingBottom:35,
    borderBottomLeftRadius:30,
    borderBottomRightRadius:30
  },

  backBtn:{ marginBottom:20 },

  title:{ fontSize:32, color:'#fff', fontWeight:'bold' },

  subtitle:{ color:'#e6f5e6', fontSize:16, marginTop:8 },

  body:{
    flex:1,
    backgroundColor:'#fff',
    padding:25,
    marginTop:-10
  },

  inputBox:{
    flexDirection:'row',
    alignItems:'center',
    backgroundColor:'#ffffff',
    borderRadius:16,
    height:58,
    paddingHorizontal:15,
    marginBottom:15,
    borderWidth:1,
    borderColor:'#e5e5e5'
  },

  input:{ flex:1, marginLeft:10, color:'#333' },

  checkboxRow:{
    flexDirection:'row',
    alignItems:'center',
    marginTop:5,
    marginBottom:25
  },

  checkbox:{
    width:20,
    height:20,
    borderWidth:2,
    borderColor:'#3BA935',
    borderRadius:5,
    marginRight:10,
    justifyContent:'center',
    alignItems:'center'
  },

  checked:{ backgroundColor:'#3BA935' },

  btn:{
    height:60,
    backgroundColor:'#3BA935',
    borderRadius:18,
    justifyContent:'center',
    alignItems:'center',
    elevation:6
  },

  btnText:{ color:'#fff', fontSize:18, fontWeight:'bold' },

  loginRow:{
    flexDirection:'row',
    justifyContent:'center',
    marginTop:25
  },

  greenText:{ color:'#3BA935', fontWeight:'bold' }
});



