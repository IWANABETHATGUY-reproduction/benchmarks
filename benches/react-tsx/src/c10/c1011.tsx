import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3034 } from '../c30/c3034';
import { Component3035 } from '../c30/c3035';
import { Component3036 } from '../c30/c3036';

interface Item1011<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1011 { Compact, Expanded, Hidden }

export interface Component1011Props extends BaseProps {
  label?: string;
  initialMode?: Mode1011;
  children?: ReactNode;
}

function computeItems1011(seed: number, size: number): Item1011[] {
  const items: Item1011[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 320) % 997 });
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

export function Component1011({ id, depth, className, onSelect, label = 'Component 1011', initialMode = Mode1011.Compact }: Component1011Props) {
  const [mode, setMode] = useState<Mode1011>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1011(320, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1011.Compact ? Mode1011.Expanded : Mode1011.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1011.Hidden) return null;

  return (
    <section className={classNames('component-1011', className, mode === Mode1011.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1011.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3034 id={id + '-3034'} depth={depth + 1} onSelect={onSelect} />
        <Component3035 id={id + '-3035'} depth={depth + 1} onSelect={onSelect} />
        <Component3036 id={id + '-3036'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
