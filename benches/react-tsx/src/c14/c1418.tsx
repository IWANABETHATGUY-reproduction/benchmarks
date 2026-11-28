import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4255 } from '../c42/c4255';
import { Component4256 } from '../c42/c4256';
import { Component4257 } from '../c42/c4257';

interface Item1418<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1418 { Compact, Expanded, Hidden }

export interface Component1418Props extends BaseProps {
  label?: string;
  initialMode?: Mode1418;
  children?: ReactNode;
}

function computeItems1418(seed: number, size: number): Item1418[] {
  const items: Item1418[] = [];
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

export function Component1418({ id, depth, className, onSelect, label = 'Component 1418', initialMode = Mode1418.Compact }: Component1418Props) {
  const [mode, setMode] = useState<Mode1418>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1418(635, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1418.Compact ? Mode1418.Expanded : Mode1418.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1418.Hidden) return null;

  return (
    <section className={classNames('component-1418', className, mode === Mode1418.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1418.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4255 id={id + '-4255'} depth={depth + 1} onSelect={onSelect} />
        <Component4256 id={id + '-4256'} depth={depth + 1} onSelect={onSelect} />
        <Component4257 id={id + '-4257'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
