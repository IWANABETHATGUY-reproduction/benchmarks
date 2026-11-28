import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2869 } from '../c28/c2869';
import { Component2870 } from '../c28/c2870';
import { Component2871 } from '../c28/c2871';

interface Item956<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode956 { Compact, Expanded, Hidden }

export interface Component956Props extends BaseProps {
  label?: string;
  initialMode?: Mode956;
  children?: ReactNode;
}

function computeItems956(seed: number, size: number): Item956[] {
  const items: Item956[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 611) % 997 });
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

export function Component956({ id, depth, className, onSelect, label = 'Component 956', initialMode = Mode956.Compact }: Component956Props) {
  const [mode, setMode] = useState<Mode956>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems956(611, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode956.Compact ? Mode956.Expanded : Mode956.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode956.Hidden) return null;

  return (
    <section className={classNames('component-956', className, mode === Mode956.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode956.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2869 id={id + '-2869'} depth={depth + 1} onSelect={onSelect} />
        <Component2870 id={id + '-2870'} depth={depth + 1} onSelect={onSelect} />
        <Component2871 id={id + '-2871'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
