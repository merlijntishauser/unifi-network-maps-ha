export type UnsubscribeFunc = () => void;

export type HassConnection = {
  subscribeMessage<T>(
    callback: (result: T) => void,
    subscribeMessage: { type: string; [key: string]: unknown },
    options?: { resubscribe?: boolean },
  ): Promise<UnsubscribeFunc>;
};

export type Hass = {
  auth?: {
    data?: {
      access_token?: string;
    };
  };
  callWS?: <T>(msg: Record<string, unknown>) => Promise<T>;
  connection?: HassConnection;
  fetchWithAuth?: (path: string, init?: RequestInit) => Promise<Response>;
};

export type CardConfig = {
  type?: string;
  entry_id?: string;
  svg_url?: string;
  data_url?: string;
  theme?: "dark" | "light" | "unifi" | "unifi-dark";
  svg_theme?: "unifi" | "unifi-dark" | "minimal" | "minimal-dark" | "classic" | "classic-dark";
  icon_set?: "isometric" | "modern";
  card_height?: string | number;
  /** Show only clients on these VLAN IDs, plus the infrastructure they connect through. */
  vlan_filter?: number | string | Array<number | string>;
  /** Show only wireless clients on these SSIDs, plus the infrastructure they connect through. */
  ssid_filter?: string | string[];
};

export type ConfigEntry = {
  entry_id: string;
  title: string;
  domain: string;
};

export type NodeStatus = {
  entity_id: string;
  state: "online" | "offline" | "unknown";
  last_changed?: string | null;
};

export type SignalQuality = "excellent" | "good" | "fair" | "poor";

/** Wireless link metrics from unifi-topology; null on wired edges. */
export type EdgeConnection = {
  signal_dbm: number | null;
  noise_dbm: number | null;
  tx_rate_mbps: number | null;
  rx_rate_mbps: number | null;
  satisfaction: number | null;
  quality: string | null;
};

export type Edge = {
  left: string;
  right: string;
  label?: string | null;
  poe?: boolean | null;
  wireless?: boolean | null;
  speed?: number | null;
  channel?: number | null;
  connection?: EdgeConnection | null;
};

export type Point = {
  x: number;
  y: number;
};

export type ViewTransform = {
  x: number;
  y: number;
  scale: number;
};

export type ViewBox = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type DeviceCounts = {
  gateways: number;
  switches: number;
  aps: number;
  clients: number;
  other: number;
};

export type StatusCounts = {
  online: number;
  offline: number;
  hasStatus: boolean;
};

export type Neighbor = {
  name: string;
  label?: string | null;
  portNumber?: number;
  wireless?: boolean | null;
  poe?: boolean | null;
};

export type FormSchemaEntry = {
  name: string;
  required?: boolean;
  selector: {
    select?: {
      mode: string;
      options: Array<{ label: string; value: string }>;
    };
    text?: {
      type?: string;
      prefix?: string;
      suffix?: string;
    };
  };
  label: string;
};

export type RelatedEntity = {
  entity_id: string;
  domain: string;
  state: string | null;
  last_changed?: string | null;
  ip?: string | null;
  friendly_name?: string | null;
};

export type ContextMenuState = {
  nodeId: string;
  x: number;
  y: number;
};

export type PortInfo = {
  port: number;
  connectedDevice: string | null;
  connectedDeviceType: string | null;
  poe: boolean;
  poeActive: boolean;
  poePower: number | null;
  speed: number | null;
};

export type DevicePort = {
  port: number;
  name: string | null;
  speed: number | null;
  poe_enabled: boolean;
  poe_active: boolean;
  poe_power: number | null;
};

export type PortModalState = {
  nodeId: string;
  nodeType: string;
  ports: PortInfo[];
};

export type VlanInfo = {
  id: number;
  name: string;
};

export type VpnTunnel = {
  name: string;
  vpn_type: string;
  remote_subnets: string[];
  ifname: string | null;
  enabled: boolean;
  up: boolean;
  gateway_mac: string | null;
};

export type DeviceDetails = {
  mac?: string | null;
  ip?: string | null;
  model?: string | null;
  model_name?: string | null;
  uplink_device?: string | null;
};

export type MapPayload = {
  schema_version?: string;
  edges: Edge[];
  node_types: Record<string, string>;
  node_names?: Record<string, string>;
  gateways?: string[];
  client_entities?: Record<string, string>;
  device_entities?: Record<string, string>;
  node_entities?: Record<string, string>;
  node_status?: Record<string, NodeStatus>;
  client_ips?: Record<string, string>;
  device_ips?: Record<string, string>;
  related_entities?: Record<string, RelatedEntity[]>;
  node_vlans?: Record<string, number | null>;
  node_ssids?: Record<string, string>;
  vlan_info?: Record<number, VlanInfo>;
  ap_client_counts?: Record<string, number>;
  device_details?: Record<string, DeviceDetails>;
  device_ports?: Record<string, DevicePort[]>;
  vpn_tunnels?: VpnTunnel[];
};

export type DeviceType = "gateway" | "switch" | "ap" | "client" | "other";

export type DeviceTypeFilters = {
  gateway: boolean;
  switch: boolean;
  ap: boolean;
  client: boolean;
  other: boolean;
};
