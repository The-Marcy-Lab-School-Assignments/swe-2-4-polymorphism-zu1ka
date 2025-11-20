/* eslint-disable max-classes-per-file */

class Payment {
  status = "pending"
     constructor(amount, recipient){
      this.amount = amount;
      this.recipient = recipient;
        
     }
     process(){
      this.status = 'completed'
      return `Payment of $${this.amount} to ${this.recipient} completed`
     }
     getDetails(){
      return `$${this.amount} to ${this.recipient} - Status: ${this.status}`
     }

}

class CreditCardPayment extends Payment{
  
  constructor(amount, recipient,cardNumber ){
    super(amount, recipient)
    this.cardNumber = cardNumber
  this.last4 = this.cardNumber.slice(-4);
  }
 process() {
   
    const baseMessage = super.process();
    return `${baseMessage} via Credit Card ****${this.last4}`;
  }

  getDetails() {
   
    const baseDetails = super.getDetails();
    return `${baseDetails} (Card: ****${this.last4})`;
  }

}


class PayPalPayment extends Payment {
  constructor(amount, recipient, email) {
    super(amount, recipient);
    this.email = email;
  }

  process() {
    const baseMessage = super.process();
    return `${baseMessage} via PayPal (${this.email})`;
  }

  getDetails() {
    const baseDetails = super.getDetails();
    return `${baseDetails} (PayPal: ${this.email})`;
  }

}

const processPayments = (payments) => {
  payments.forEach(payment => {
    console.log(payment.getDetails());
    console.log(payment.process());
  })
  return payments.reduce((acc, curr) => acc + curr.amount, 0)
};

module.exports = {
  Payment,
  CreditCardPayment,
  PayPalPayment,
  processPayments,
};
