import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2599 } from '../c25/c2599';
import { Component2600 } from '../c26/c2600';
import { Component2601 } from '../c26/c2601';

interface Item866<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode866 { Compact, Expanded, Hidden }

export interface Component866Props extends BaseProps {
  label?: string;
  initialMode?: Mode866;
  children?: ReactNode;
}

function computeItems866(seed: number, size: number): Item866[] {
  const items: Item866[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 742) % 997 });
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

export function Component866({ id, depth, className, onSelect, label = 'Component 866', initialMode = Mode866.Compact }: Component866Props) {
  const [mode, setMode] = useState<Mode866>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems866(742, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode866.Compact ? Mode866.Expanded : Mode866.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode866.Hidden) return null;

  return (
    <section className={classNames('component-866', className, mode === Mode866.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode866.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2599 id={id + '-2599'} depth={depth + 1} onSelect={onSelect} />
        <Component2600 id={id + '-2600'} depth={depth + 1} onSelect={onSelect} />
        <Component2601 id={id + '-2601'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
