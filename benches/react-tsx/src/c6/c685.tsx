import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2056 } from '../c20/c2056';
import { Component2057 } from '../c20/c2057';
import { Component2058 } from '../c20/c2058';

interface Item685<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode685 { Compact, Expanded, Hidden }

export interface Component685Props extends BaseProps {
  label?: string;
  initialMode?: Mode685;
  children?: ReactNode;
}

function computeItems685(seed: number, size: number): Item685[] {
  const items: Item685[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 635) % 997 });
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

export function Component685({ id, depth, className, onSelect, label = 'Component 685', initialMode = Mode685.Compact }: Component685Props) {
  const [mode, setMode] = useState<Mode685>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems685(635, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode685.Compact ? Mode685.Expanded : Mode685.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode685.Hidden) return null;

  return (
    <section className={classNames('component-685', className, mode === Mode685.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode685.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2056 id={id + '-2056'} depth={depth + 1} onSelect={onSelect} />
        <Component2057 id={id + '-2057'} depth={depth + 1} onSelect={onSelect} />
        <Component2058 id={id + '-2058'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
