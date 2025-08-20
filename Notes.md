The app itself is a solution for paying for packing spaces. The flow is this When you click on the app, the splash screen displays logo of the owner of the app which is waterfront mall, then at the bottom it displays logo of the company providing the solution, which is medici, and a continue. when the continue button is clicked, we'll use a package for reading/scanning QR codes to get the code(from the QR) then use that code to make an api request to the server to get the ticket details, we will display that on a screen, then have a button below asking you to proceed to pay. When we click the button we go to a screen displaying a textinput that will ask you to enter your phone number, then below that pay now. The pay now button triggers an stk push, when the stk push has been triggered, we go to the next screen that will be waiting for a callback from the api, so we display a loading screen, if the response is ok we show them a good payment successful, then have a button to take them home, if payment failed, let's show them payment failed and a button to retry or go home. Remember, I do not have a design for this and I am fully relying on you... First things first,...you have the whole flow,..

Create a SplashScreen component in React Native (JS) using CustomCSS.  

Next Create a HomeScreen with the following:
- Fullscreen background white.  
- At the center: logo of Waterfront Mall (use placeholder image from assets).  
- At the bottom: logo of Medici (placeholder image).  
- A “Continue” button styled with CustomCSS.  
- On press, navigate to QRScanScreen with a fade transition using react-reanimated.


Create a QRScanScreen component using expo-barcode-scanner.  
- Request camera permission.  
- Show camera viewfinder with a border.  
- On successful scan, call an API (use axios) with the scanned QR code to get ticket details.  
- After fetching, navigate to TicketScreen and pass the details.


Create a TicketScreen component.  
- Display ticket details (car number, time, fee, etc).  
- At the bottom, add a “Proceed to Pay” button.  
- On press, navigate to PaymentScreen with reanimated slide-up transition.

Create a PaymentScreen component.  
- Show a TextInput asking for phone number.  
- Add a “Pay Now” button.  
- When clicked, trigger an API request to initiate an STK push.  
- After request, navigate to WaitingScreen.


Create a WaitingScreen component.  
- Show loading animation (spinner or reanimated pulsing circle).  
- Poll or wait for API callback response.  
- If response = success, navigate to ResultScreen with “Payment Successful” message.  
- If response = fail, show “Payment Failed” with buttons Retry / Go Home.

Create a ResultScreen component.  
- If success: big green check icon, message “Payment Successful”, button “Go Home”.  
- If failure: red cross icon, message “Payment Failed”, buttons “Retry” or “Go Home”.  
- Use reanimated fade + scale transitions for entry animations.


