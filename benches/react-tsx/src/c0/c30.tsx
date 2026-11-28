import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component91 } from './c91';
import { Component92 } from './c92';
import { Component93 } from './c93';

interface Item30<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode30 { Compact, Expanded, Hidden }

export interface Component30Props extends BaseProps {
  label?: string;
  initialMode?: Mode30;
  children?: ReactNode;
}

function computeItems30(seed: number, size: number): Item30[] {
  const items: Item30[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 758) % 997 });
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

export function Component30({ id, depth, className, onSelect, label = 'Component 30', initialMode = Mode30.Compact }: Component30Props) {
  const [mode, setMode] = useState<Mode30>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems30(758, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode30.Compact ? Mode30.Expanded : Mode30.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode30.Hidden) return null;

  return (
    <section className={classNames('component-30', className, mode === Mode30.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode30.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component91 id={id + '-91'} depth={depth + 1} onSelect={onSelect} />
        <Component92 id={id + '-92'} depth={depth + 1} onSelect={onSelect} />
        <Component93 id={id + '-93'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
