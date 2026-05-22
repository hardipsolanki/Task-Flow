import { Login, Signup } from '@/types';
import firestore from '@react-native-firebase/firestore';
import auth, { GoogleAuthProvider, getAuth, signInWithCredential } from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

class Authentication {

    //   public authInstance;
    //   private db;
    //   private usersCollection;

    //   constructor () {
    //     this.authInstance = auth();
    //     this.db = firestore();
    //     this.usersCollection = this.db.collection("users");
    //   }
    async signUp(user: Signup) {
        try {
            const response = await auth().createUserWithEmailAndPassword(user.email, user.password);
            const createUser = {
                uid: response.user.uid,
                ...user,
                createdAt: new Date(),
            }

            await firestore().collection("users").doc(response.user.uid).set(createUser);
            return createUser

        } catch (error) {
            console.log("Error creating user:", error);
            throw error;
        }
    }

    async login({ email, password }: Login) {
        try {
            const userCredential = await auth().signInWithEmailAndPassword(email, password);
            return userCredential.user;
        } catch (error) {
            console.log("Error logging in:", error);
            throw error;
        }
    }

    async getAuth() {
        try {
            const user = auth().currentUser;
            return user;
        } catch (error) {
            console.log("Error getting auth:", error);
            throw error;
        }
    }


    async logOut() {
        try {
            await auth().signOut();
        } catch (error) {
            console.log("Error logging out:", error);
            throw error;
        }
    }

    async signInWithGoogle() {
        try {
            // Check Play Services
            await GoogleSignin.hasPlayServices({
                showPlayServicesUpdateDialog: true,
            });

            // Open Google Sign-In
            const signInResult = await GoogleSignin.signIn();

            // Get ID Token
            const idToken =
                signInResult.data?.idToken

            if (!idToken) {
                signInResult?.idToken
            }

            // Create Firebase Credential
            const googleCredential =
                GoogleAuthProvider.credential(idToken);

            // Firebase Login
            const userCredential = await signInWithCredential(
                getAuth(),
                googleCredential
            );

            await firestore().collection("users").doc(userCredential.user.uid).set({
                uid: userCredential.user.uid,
                email: userCredential.user.email,
                fullName: userCredential.user.displayName,
                createdAt: new Date(),
            });

            return userCredential.user;
        } catch (error) {
            console.log("GOOGLE SIGN IN ERROR:", error);
            throw error;
        }
    };


}


export const authServices = new Authentication();
