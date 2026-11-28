import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2164 } from '../c21/c2164';
import { Component2165 } from '../c21/c2165';
import { Component2166 } from '../c21/c2166';

interface Item721<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode721 { Compact, Expanded, Hidden }

export interface Component721Props extends BaseProps {
  label?: string;
  initialMode?: Mode721;
  children?: ReactNode;
}

function computeItems721(seed: number, size: number): Item721[] {
  const items: Item721[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 956) % 997 });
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

export function Component721({ id, depth, className, onSelect, label = 'Component 721', initialMode = Mode721.Compact }: Component721Props) {
  const [mode, setMode] = useState<Mode721>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems721(956, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode721.Compact ? Mode721.Expanded : Mode721.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode721.Hidden) return null;

  return (
    <section className={classNames('component-721', className, mode === Mode721.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode721.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2164 id={id + '-2164'} depth={depth + 1} onSelect={onSelect} />
        <Component2165 id={id + '-2165'} depth={depth + 1} onSelect={onSelect} />
        <Component2166 id={id + '-2166'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
