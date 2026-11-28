import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1033 } from '../c10/c1033';
import { Component1034 } from '../c10/c1034';
import { Component1035 } from '../c10/c1035';

interface Item344<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode344 { Compact, Expanded, Hidden }

export interface Component344Props extends BaseProps {
  label?: string;
  initialMode?: Mode344;
  children?: ReactNode;
}

function computeItems344(seed: number, size: number): Item344[] {
  const items: Item344[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 594) % 997 });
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

export function Component344({ id, depth, className, onSelect, label = 'Component 344', initialMode = Mode344.Compact }: Component344Props) {
  const [mode, setMode] = useState<Mode344>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems344(594, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode344.Compact ? Mode344.Expanded : Mode344.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode344.Hidden) return null;

  return (
    <section className={classNames('component-344', className, mode === Mode344.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode344.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1033 id={id + '-1033'} depth={depth + 1} onSelect={onSelect} />
        <Component1034 id={id + '-1034'} depth={depth + 1} onSelect={onSelect} />
        <Component1035 id={id + '-1035'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
