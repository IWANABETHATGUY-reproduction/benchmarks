import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4861 } from '../c48/c4861';
import { Component4862 } from '../c48/c4862';
import { Component4863 } from '../c48/c4863';

interface Item1620<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1620 { Compact, Expanded, Hidden }

export interface Component1620Props extends BaseProps {
  label?: string;
  initialMode?: Mode1620;
  children?: ReactNode;
}

function computeItems1620(seed: number, size: number): Item1620[] {
  const items: Item1620[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 712) % 997 });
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

export function Component1620({ id, depth, className, onSelect, label = 'Component 1620', initialMode = Mode1620.Compact }: Component1620Props) {
  const [mode, setMode] = useState<Mode1620>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1620(712, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1620.Compact ? Mode1620.Expanded : Mode1620.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1620.Hidden) return null;

  return (
    <section className={classNames('component-1620', className, mode === Mode1620.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1620.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4861 id={id + '-4861'} depth={depth + 1} onSelect={onSelect} />
        <Component4862 id={id + '-4862'} depth={depth + 1} onSelect={onSelect} />
        <Component4863 id={id + '-4863'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
