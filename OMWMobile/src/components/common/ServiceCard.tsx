import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ViewStyle,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {colors} from '@/theme/colors';
import {Service} from '@/types';

interface ServiceCardProps {
  service: Service;
  onPress: (service: Service) => void;
  style?: ViewStyle;
  showPrice?: boolean;
  variant?: 'default' | 'compact' | 'featured';
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  onPress,
  style,
  showPrice = true,
  variant = 'default',
}) => {
  const getCardStyle = () => {
    switch (variant) {
      case 'compact':
        return [styles.card, styles.compactCard];
      case 'featured':
        return [styles.card, styles.featuredCard];
      default:
        return styles.card;
    }
  };

  const renderImage = () => {
    if (variant === 'compact') return null;

    return (
      <View style={styles.imageContainer}>
        {service.image ? (
          <Image source={{uri: service.image}} style={styles.image} />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Icon name="home-repair-service" size={32} color={colors.textTertiary} />
          </View>
        )}
        {variant === 'featured' && (
          <View style={styles.featuredBadge}>
            <Text style={styles.featuredText}>Featured</Text>
          </View>
        )}
      </View>
    );
  };

  const renderRating = () => {
    if (!service.rating) return null;

    return (
      <View style={styles.ratingContainer}>
        <Icon name="star" size={16} color={colors.warning} />
        <Text style={styles.ratingText}>{service.rating.toFixed(1)}</Text>
        <Text style={styles.reviewsText}>({service.reviews || 0})</Text>
      </View>
    );
  };

  const renderPrice = () => {
    if (!showPrice || !service.basePrice) return null;

    return (
      <View style={styles.priceContainer}>
        <Text style={styles.priceText}>₹{service.basePrice}</Text>
        <Text style={styles.priceUnit}>starting from</Text>
      </View>
    );
  };

  const renderTags = () => {
    if (!service.tags || service.tags.length === 0) return null;

    return (
      <View style={styles.tagsContainer}>
        {service.tags.slice(0, 2).map((tag, index) => (
          <View key={index} style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ))}
      </View>
    );
  };

  return (
    <TouchableOpacity
      style={[getCardStyle(), style]}
      onPress={() => onPress(service)}
      activeOpacity={0.8}
    >
      {renderImage()}
      
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={2}>
            {service.name}
          </Text>
          {service.isAvailable === false && (
            <View style={styles.unavailableBadge}>
              <Text style={styles.unavailableText}>Unavailable</Text>
            </View>
          )}
        </View>
        
        <Text style={styles.description} numberOfLines={variant === 'compact' ? 1 : 2}>
          {service.description}
        </Text>
        
        {renderRating()}
        {renderTags()}
        
        <View style={styles.footer}>
          {renderPrice()}
          <View style={styles.bookButton}>
            <Text style={styles.bookButtonText}>Book Now</Text>
            <Icon name="arrow-forward" size={16} color={colors.primary} />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  compactCard: {
    flexDirection: 'row',
    padding: 12,
    marginBottom: 8,
  },
  featuredCard: {
    borderWidth: 2,
    borderColor: colors.warning,
  },
  imageContainer: {
    position: 'relative',
    height: 160,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imagePlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.surfaceVariant,
    justifyContent: 'center',
    alignItems: 'center',
  },
  featuredBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: colors.warning,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  featuredText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textOnSecondary,
  },
  content: {
    padding: 16,
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    flex: 1,
    marginRight: 8,
  },
  unavailableBadge: {
    backgroundColor: colors.error,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  unavailableText: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.textOnPrimary,
  },
  description: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: 12,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.text,
    marginLeft: 4,
  },
  reviewsText: {
    fontSize: 12,
    color: colors.textTertiary,
    marginLeft: 4,
  },
  tagsContainer: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  tag: {
    backgroundColor: colors.primary + '20',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginRight: 8,
  },
  tagText: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '500',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceContainer: {
    flex: 1,
  },
  priceText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.primary,
  },
  priceUnit: {
    fontSize: 12,
    color: colors.textTertiary,
    marginTop: 2,
  },
  bookButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: colors.primary + '20',
    borderRadius: 8,
  },
  bookButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
    marginRight: 4,
  },
});

export default ServiceCard;
