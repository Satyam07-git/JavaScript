// Synchronous Code....
// Any piece of code that execute in same time..(on the spot..)

// Asynch..Code..
// Any piece of code that may not be execute in same time..
// eg..eventListner,DB connection request,Network call..

// Blocking....
// some piece of code are waiting due to some async..code piece are written above it..
// this is called blocking..

// Sync code..handles normally..
// Asyn code handle by using event loop..

// Event Loop..
// Component..Call stack,Browser,Call-Back/Task queue..

// CallStack(Asyn code) --> Browser --> CallBack Queue --> Call Stack(back to it,if callStack is empty(checked by event loop)) --> Code executed
//
//
