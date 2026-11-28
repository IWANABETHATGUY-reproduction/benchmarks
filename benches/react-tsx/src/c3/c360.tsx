import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1081 } from '../c10/c1081';
import { Component1082 } from '../c10/c1082';
import { Component1083 } from '../c10/c1083';

interface Item360<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode360 { Compact, Expanded, Hidden }

export interface Component360Props extends BaseProps {
  label?: string;
  initialMode?: Mode360;
  children?: ReactNode;
}

function computeItems360(seed: number, size: number): Item360[] {
  const items: Item360[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 554) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component360({ id, depth, className, onSelect, label = 'Component 360', initialMode = Mode360.Compact }: Component360Props) {
  const [mode, setMode] = useState<Mode360>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems360(554, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode360.Compact ? Mode360.Expanded : Mode360.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode360.Hidden) return null;

  return (
    <section className={classNames('component-360', className, mode === Mode360.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode360.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1081 id={id + '-1081'} depth={depth + 1} onSelect={onSelect} />
        <Component1082 id={id + '-1082'} depth={depth + 1} onSelect={onSelect} />
        <Component1083 id={id + '-1083'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
