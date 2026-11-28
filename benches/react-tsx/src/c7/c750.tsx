import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2251 } from '../c22/c2251';
import { Component2252 } from '../c22/c2252';
import { Component2253 } from '../c22/c2253';

interface Item750<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode750 { Compact, Expanded, Hidden }

export interface Component750Props extends BaseProps {
  label?: string;
  initialMode?: Mode750;
  children?: ReactNode;
}

function computeItems750(seed: number, size: number): Item750[] {
  const items: Item750[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 801) % 997 });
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

export function Component750({ id, depth, className, onSelect, label = 'Component 750', initialMode = Mode750.Compact }: Component750Props) {
  const [mode, setMode] = useState<Mode750>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems750(801, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode750.Compact ? Mode750.Expanded : Mode750.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode750.Hidden) return null;

  return (
    <section className={classNames('component-750', className, mode === Mode750.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode750.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2251 id={id + '-2251'} depth={depth + 1} onSelect={onSelect} />
        <Component2252 id={id + '-2252'} depth={depth + 1} onSelect={onSelect} />
        <Component2253 id={id + '-2253'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
