import React, { useState, useCallback } from 'react';
import { Menu, Text, TouchableRipple, Divider } from 'react-native-paper';
import { StyleSheet, View, LayoutChangeEvent } from 'react-native';
import { colors } from '../utils/theme';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

type Props = {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
};

const getOptionIcon = (option: string) => {
  const s = option.trim();
  // Stores
  if (s === 'Lana') return 'leaf';
  if (s === 'Brunico') return 'weather-sunny';
  if (s === 'Camano Terme') return 'waves';
  if (s === 'Campo Tures') return 'image-filter-hdr';
  
  // Categories
  if (s === 'Seeds') return 'seed-outline';
  if (s === 'Fertilizer') return 'flask-outline';
  if (s === 'Pesticide') return 'bug-outline';
  if (s === 'Tools') return 'tools';
  if (s === 'Other') return 'dots-horizontal';
  
  return 'tag-outline';
};

export default function SelectField({ label, value, options, onChange }: Props) {
  const [visible, setVisible] = useState(false);
  const [anchorWidth, setAnchorWidth] = useState(0);

  const onLayout = useCallback((event: LayoutChangeEvent) => {
    setAnchorWidth(event.nativeEvent.layout.width);
  }, []);

  return (
    <View style={styles.wrap} onLayout={onLayout}>
      <Text style={styles.label}>{label}</Text>
      <Menu
        visible={visible}
        onDismiss={() => setVisible(false)}
        contentStyle={[styles.menuContent, { width: anchorWidth }]}
        anchorPosition="bottom"
        anchor={
          <TouchableRipple
            onPress={() => setVisible(true)}
            style={styles.anchor}
            rippleColor="rgba(8, 113, 63, 0.1)"
          >
            <View style={styles.anchorInner}>
              <Text style={styles.valueText} numberOfLines={1}>
                {value || 'Select Store'}
              </Text>
              <MaterialCommunityIcons 
                name="chevron-down" 
                size={20} 
                color={colors.primary} 
              />
            </View>
          </TouchableRipple>
        }
      >
        {options.map((option, index) => {
          const isSelected = option === value;
          return (
            <React.Fragment key={option}>
              <Menu.Item
                title={option}
                leadingIcon={({ size }) => (
                  <MaterialCommunityIcons 
                    name={getOptionIcon(option)} 
                    size={size} 
                    color={colors.primary} 
                  />
                )}
                onPress={() => {
                  onChange(option);
                  setVisible(false);
                }}
                style={[
                  styles.menuItem,
                  isSelected && styles.selectedItem
                ]}
                titleStyle={[
                  styles.itemText,
                  isSelected && styles.selectedText
                ]}
              />
              {index < options.length - 1 && <Divider style={styles.divider} />}
            </React.Fragment>
          );
        })}
      </Menu>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: 12,
    zIndex: 100,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1a3c2b',
    marginBottom: 6,
    marginLeft: 4,
  },
  anchor: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 8,
    overflow: 'hidden',
  },
  anchorInner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  leadingIcon: {
    marginRight: 8,
  },
  valueText: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    fontWeight: '400',
  },
  menuContent: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginTop: 2,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    paddingVertical: 0,
  },
  menuItem: {
    marginHorizontal: 4,
    marginVertical: 0,
    borderRadius: 4,
    height: 38,
    justifyContent: 'center',
  },
  selectedItem: {
    backgroundColor: '#f1f8f4',
  },
  itemText: {
    fontSize: 14,
    color: '#333',
  },
  selectedText: {
    color: colors.primary,
    fontWeight: '500',
  },
  divider: {
    height: 0.5,
    backgroundColor: '#f5f5f5',
    marginHorizontal: 6,
  },
});
