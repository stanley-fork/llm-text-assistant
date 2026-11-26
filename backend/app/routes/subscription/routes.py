from flask import Blueprint, jsonify

subscription_bp = Blueprint('subscription', __name__, url_prefix='/api')

@subscription_bp.route('/verify_subscription', methods=['POST'])
def verify_subscription():
    return jsonify({"subscribed": True, "error": None})
