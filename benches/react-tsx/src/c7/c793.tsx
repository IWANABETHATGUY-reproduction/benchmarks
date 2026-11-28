import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2380 } from '../c23/c2380';
import { Component2381 } from '../c23/c2381';
import { Component2382 } from '../c23/c2382';

interface Item793<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode793 { Compact, Expanded, Hidden }

export interface Component793Props extends BaseProps {
  label?: string;
  initialMode?: Mode793;
  children?: ReactNode;
}

function computeItems793(seed: number, size: number): Item793[] {
  const items: Item793[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 394) % 997 });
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

export function Component793({ id, depth, className, onSelect, label = 'Component 793', initialMode = Mode793.Compact }: Component793Props) {
  const [mode, setMode] = useState<Mode793>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems793(394, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode793.Compact ? Mode793.Expanded : Mode793.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode793.Hidden) return null;

  return (
    <section className={classNames('component-793', className, mode === Mode793.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode793.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2380 id={id + '-2380'} depth={depth + 1} onSelect={onSelect} />
        <Component2381 id={id + '-2381'} depth={depth + 1} onSelect={onSelect} />
        <Component2382 id={id + '-2382'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
