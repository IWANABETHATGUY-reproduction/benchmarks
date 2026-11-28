import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2062 } from '../c20/c2062';
import { Component2063 } from '../c20/c2063';
import { Component2064 } from '../c20/c2064';

interface Item687<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode687 { Compact, Expanded, Hidden }

export interface Component687Props extends BaseProps {
  label?: string;
  initialMode?: Mode687;
  children?: ReactNode;
}

function computeItems687(seed: number, size: number): Item687[] {
  const items: Item687[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 297) % 997 });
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

export function Component687({ id, depth, className, onSelect, label = 'Component 687', initialMode = Mode687.Compact }: Component687Props) {
  const [mode, setMode] = useState<Mode687>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems687(297, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode687.Compact ? Mode687.Expanded : Mode687.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode687.Hidden) return null;

  return (
    <section className={classNames('component-687', className, mode === Mode687.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode687.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2062 id={id + '-2062'} depth={depth + 1} onSelect={onSelect} />
        <Component2063 id={id + '-2063'} depth={depth + 1} onSelect={onSelect} />
        <Component2064 id={id + '-2064'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
